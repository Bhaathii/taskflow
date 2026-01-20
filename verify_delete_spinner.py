import time
from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        # Grant permissions for clipboard, notifications, etc to avoid any popups
        context = browser.new_context(
            permissions=["clipboard-read", "clipboard-write", "notifications"],
            storage_state=None
        )

        # Inject localStorage for authentication
        # We need to do this before navigating
        page = context.new_page()

        # Mock the initial tasks load
        # We'll intercept the GET /api/tasks request
        page.route("**/api/tasks", lambda route: route.fulfill(
            status=200,
            content_type="application/json",
            body='[{"_id": "test-task-id", "title": "Test Task", "description": "This is a test task", "completed": false, "createdAt": "2023-10-27T10:00:00.000Z"}]'
        ))

        # We need to simulate the "hanging" DELETE request to see the spinner.
        # We will store the route in a variable to fulfill it later.
        delete_route = None

        def handle_delete_route(route):
            nonlocal delete_route
            print("Intercepted DELETE request (holding)...")
            delete_route = route
            # Do NOT fulfill yet. We want to see the spinner.

        page.route("**/api/tasks/*", lambda route: handle_delete_route(route) if route.request.method == "DELETE" else route.continue_())

        # Navigate to the app (using the file protocol or localhost if running, assuming localhost:3000 for this env)
        # Since we are in a sandbox, we assume the frontend is served.
        # However, we don't have a full dev server running in this script, we usually rely on `npm start`.
        # Assuming `npm start` is running on port 3000.
        try:
            page.goto("http://localhost:3000")
        except Exception as e:
            print(f"Error connecting to localhost:3000: {e}")
            return

        # Set localStorage after load (or before if we used add_init_script, but React reads on mount)
        # React app reads localStorage on load. We might need to reload or inject before load.
        # Let's inject before load using add_init_script

        # Reset and try again with init script
        page.close()
        page = context.new_page()
        page.add_init_script("""
            localStorage.setItem('user', JSON.stringify({ name: 'Test User', email: 'test@example.com' }));
            localStorage.setItem('userId', 'test-user-id');
            localStorage.setItem('authToken', 'fake-token');
        """)

        # Re-setup routes
        page.route("**/api/tasks", lambda route: route.fulfill(
            status=200,
            content_type="application/json",
            body='[{"_id": "test-task-id", "title": "Test Task", "description": "This is a test task", "completed": false, "createdAt": "2023-10-27T10:00:00.000Z"}]'
        ))
        page.route("**/api/tasks/*", lambda route: handle_delete_route(route) if route.request.method == "DELETE" else route.continue_())

        print("Navigating to app...")
        page.goto("http://localhost:3000")

        # Wait for the task to appear
        print("Waiting for task list...")
        # We wait for the "Loading your tasks..." to disappear or the task to appear.
        # Based on previous knowledge, we wait for the task text.
        try:
            page.wait_for_selector("text=Test Task", timeout=10000)
        except:
            print("Timed out waiting for task. Taking screenshot of failure.")
            page.screenshot(path="verification_failure.png")
            browser.close()
            return

        print("Task found. clicking delete...")

        # Handle the window.confirm dialog
        page.on("dialog", lambda dialog: dialog.accept())

        # Find the delete button.
        # Using aria-label as per "Palette" standards
        delete_btn = page.get_by_label("Delete task: Test Task")
        delete_btn.click()

        print("Clicked delete. Waiting for 'Deleting...' text...")

        # Now we expect the UI to show "Deleting..." (text change) and be disabled
        # logic: {isDeleting ? 'Deleting...' : 'Delete'}
        try:
            page.wait_for_selector("text=Deleting...", timeout=5000)
            print("Found 'Deleting...' text.")
        except:
             print("Could not find 'Deleting...' text.")

        print("Taking screenshot...")
        page.screenshot(path="verification_loading_state.png")

        # Now fulfill the request to clean up
        if delete_route:
            print("Fulfilling delete request...")
            delete_route.fulfill(status=200, body='{"message": "Deleted"}')
        else:
            print("Warning: DELETE route was never intercepted!")

        print("Done!")
        browser.close()

if __name__ == "__main__":
    run()
