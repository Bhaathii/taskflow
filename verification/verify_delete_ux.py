from playwright.sync_api import sync_playwright, expect
import time
import re

def verify_delete_ux():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context()
        page = context.new_page()

        # Mock localStorage
        page.add_init_script("""
            localStorage.setItem('user', JSON.stringify({
                name: 'Test User',
                sub: 'test-user-id',
                email: 'test@example.com'
            }));
            localStorage.setItem('userId', 'test-user-id');
            localStorage.setItem('authToken', 'test-token');
        """)

        # Mock API response
        tasks_data = [
            {
                "_id": "task1",
                "title": "UX Verification Task",
                "description": "Testing the delete button state",
                "completed": False,
                "priority": "medium",
                "createdAt": "2023-10-27T10:00:00.000Z",
                "dueDate": "2023-11-01T10:00:00.000Z",
                "reminder": False,
                "userId": "test-user-id"
            }
        ]

        page.route("**/api/tasks", lambda route: route.fulfill(
            status=200,
            content_type="application/json",
            body=str(tasks_data).replace("'", '"').replace("False", "false").replace("True", "true")
        ))

        # Store the delete route to control completion
        routes = []
        def handle_delete(route):
            print("Intercepted DELETE request")
            routes.append(route)
            # Do NOT fulfill yet

        page.route("**/api/tasks/task1", handle_delete)

        try:
            page.goto("http://localhost:3000", timeout=60000)
        except Exception as e:
            print(f"Failed to load page: {e}")
            return

        try:
            expect(page.get_by_text("UX Verification Task")).to_be_visible(timeout=10000)
        except Exception as e:
            print(f"Task did not appear: {e}")
            page.screenshot(path="verification/error_state.png")
            return

        # 1. Verify aria-label on Delete button
        delete_button = page.locator('button[title="Delete task"]')
        expect(delete_button).to_have_attribute("aria-label", "Delete task: UX Verification Task")
        print("SUCCESS: aria-label on delete button is correct")

        # 2. Verify aria-label on Edit button
        edit_button = page.locator('button[title="Edit task"]')
        expect(edit_button).to_have_attribute("aria-label", "Edit task: UX Verification Task")
        print("SUCCESS: aria-label on edit button is correct")

        # 3. Verify aria-pressed on filter buttons
        # The button text contains emoji and dynamic count, so use loose matching or aria-label
        filter_group = page.locator('div[role="group"][aria-label="Filter tasks"]')
        expect(filter_group).to_be_visible()

        # Find 'All' button within the group
        all_button = filter_group.locator('button').first
        expect(all_button).to_have_attribute("aria-pressed", "true")
        print("SUCCESS: aria-pressed on 'All' filter is correct")

        # Find 'Pending' button (should be second)
        pending_button = filter_group.locator('button').nth(1)
        expect(pending_button).to_have_attribute("aria-pressed", "false")
        print("SUCCESS: aria-pressed on 'Pending' filter is correct")


        # 4. Trigger Delete and verify loading state
        page.on("dialog", lambda dialog: dialog.accept())

        print("Clicking delete...")
        delete_button.click()

        # Verify "Deleting..." text
        # Since the request is intercepted and hung, the UI should stay in "Deleting..." state
        try:
            expect(delete_button).to_have_text("Deleting...", timeout=5000)
            expect(delete_button).to_be_disabled()
            print("SUCCESS: Button text changed to 'Deleting...' and is disabled")
        except Exception as e:
            print(f"ERROR verifying loading state: {e}")

        # Take screenshot of the loading state
        page.screenshot(path="verification/delete_loading_state.png")
        print("Screenshot saved")

        # Now fulfill the request to complete the action
        if routes:
            routes[0].fulfill(status=200, body="{}")
            print("Fulfilled DELETE request")
        else:
            print("WARNING: No DELETE request was intercepted")

        # Verify task is gone
        try:
            expect(page.get_by_text("UX Verification Task")).not_to_be_visible(timeout=5000)
            print("SUCCESS: Task removed from list")
        except Exception as e:
            print(f"ERROR verifying task removal: {e}")

        browser.close()

if __name__ == "__main__":
    verify_delete_ux()
