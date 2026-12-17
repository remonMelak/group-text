# Group Text Pro

Page: https://remonmelak.github.io/group-text/group-text-pro/

"Send with Shortcut" copies the message and the people to the clipboard, then runs an iPhone shortcut named **Group Text Pro**. The shortcut sends one personal text to each person and returns to the page, which marks them as Sent.

## Build the shortcut (once, on the iPhone)

Open the **Shortcuts** app.

### Create it

1. Tap **+** (top right).
2. Tap the name at the top, then **Rename**. Type exactly `Group Text Pro`.

### Add the actions in this order

Use **Search Actions** at the bottom to find each one.

3. **Get Clipboard**
4. **Get Dictionary from Input**. It fills in **Clipboard** by itself.
5. **Get Dictionary Value**. Set it to: Get **Value** for `message` in **Dictionary**.
6. **Set Variable**. Name it `Message`. The input is **Dictionary Value**.
7. **Get Dictionary Value** again. Get **Value** for `people` in **Dictionary**. Make sure it uses **Dictionary**, not the earlier Dictionary Value.
8. **Repeat with Each**. Tap **Items** and choose the Dictionary Value from step 7. An **End Repeat** appears below it.

### Inside the repeat

Drag each new action between **Repeat** and **End Repeat**.

9. **Get Dictionary Value**: Get **Value** for `name` in **Repeat Item**.
10. **Set Variable**: `Name`.
11. **Get Dictionary Value**: Get **Value** for `phone` in **Repeat Item**.
12. **Set Variable**: `Phone`.
13. **Replace Text**: Replace `{name}` with the variable **Name** in the variable **Message**. Type `{name}` exactly, in lowercase.
14. **Send Message**:
    - Message: **Updated Text** (the result of step 13).
    - Recipients: tap the field and choose the variable **Phone**.
    - Tap the small arrow on the action and turn **Show When Run** off.
15. Optional: add **Wait** with 1 second after Send Message, so Messages is not flooded.

16. Tap **Done**.

## Test it without the page

1. Copy this text, with your own number in place of `5551234567`:

   ```
   {"message":"Hi {name}, test","people":[{"name":"Me","phone":"5551234567"}]}
   ```

2. Run the shortcut. The first time, iOS asks to allow sending messages. Tap **Always Allow**.
3. You should get "Hi Me, test".

## Test from the page

1. Send to 2–3 people with **Send with Shortcut**. If Safari asks "Open in Shortcuts?", tap **Open**.
2. When the shortcut finishes, the page should come back and show "Done, N messages sent".
3. If it does not come back, open the page and tap **Mark as sent**.

## Share the shortcut

1. Long-press the shortcut, then tap **Share**, then **Copy iCloud Link**.
2. Put the link in `SHORTCUT_INSTALL_URL` near the top of the script in `index.html`. The "Install the Shortcut" button in Settings then appears.

## Notes

- The shortcut reads the clipboard itself (step 3), so it works whether or not iOS passes the clipboard in as the shortcut's input.
- If you rename the shortcut, also change `SHORTCUT_NAME` in `index.html`. The two names must match exactly.
- On Android, and when the Shortcut is not installed, use **Send one by one**.
