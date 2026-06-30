# Defects Found

## DEF-001

### Title

Launch button does not trigger any visible action.

### Module

Execution → Active Campaigns

### Steps to Reproduce

1. Navigate to the **Execution** tab.
2. Locate a campaign with an enabled **Launch** button.
3. Click the **Launch** button.

### Expected Result

* The campaign should transition to the next state (for example, from Draft to Queued/Sent), or
* A success message/notification should be displayed to confirm the launch action.

### Actual Result

Clicking the **Launch** button does not produce any visible UI update, status change, or success/error feedback.

### Impact

Users cannot determine whether the campaign launch action was successful.

### Severity

Medium

---

## DEF-002

### Title

Channel filter does not visibly filter campaigns.

### Module

Execution → Active Campaigns

### Steps to Reproduce

1. Navigate to the **Execution** tab.
2. Select **Email** from the **Filter by Channel** dropdown.
3. Observe the list of campaigns.

### Expected Result

Only campaigns belonging to the selected channel (**Email**) should be displayed.

### Actual Result

The campaign list remains unchanged and campaigns from other channels continue to be displayed.

### Impact

Users are unable to effectively filter campaigns by channel.

### Severity

Medium
