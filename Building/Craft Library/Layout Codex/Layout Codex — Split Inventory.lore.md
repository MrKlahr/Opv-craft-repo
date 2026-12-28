---
name: Layout Codex — Split Inventory
description: Recreate the Inventory Showcase with one column of carried items
  and an illustrated preview beside it. Covers reference data, hover previews,
  touch access, and the native inventory editor.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-15ae4634d2ee
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Split inventory with an item preview

Open the demo file "Inventory Showcase" (it went with the package; a copy is kept with the builders) and choose **Inventory**. The wide
view puts a compact list on the left and a dark, illustrated preview on the
right. The first carried item supplies the resting preview. Moving the pointer
over another row swaps in its artwork, name, slot, quantity, and description.
Open a row to see the full details with a keyboard or touch. At narrow widths,
the expandable list fills the sheet.

## Recreate it on a character sheet

1. Read the target character schema first. Reuse its carried-item collection if
   it has one. The example stores one array, `inventory`, with an item reference
   and quantity per row. The item record owns the name, image, slot, and
   description. Use the receiving project's item types and records.
2. Add a computed array like `_inventoryRows`. Map the carried rows, passing
   each reference value to `load(row.item)`. Project only the fields the UI
   needs. Use a fallback name for missing files and an empty art URL for missing
   images. Keep the projection out of stored file content.
3. Copy the `inventory` subtree from the **Inventory Browser** type
   (`/file-types/inventory-browser/layout.json` in Craft,
   `.craft/file-types/inventory-browser.json` in a CLI checkout). Add its root
   as a child of the existing sheet Tabs and add the matching tab entry at
   the same index. Rename any element IDs that collide, including child links.
4. Use `@container/bulk` on the outer panel. The `wide` and `narrow` wrappers
   switch at 576 px of available panel width. In `split`, keep the list and
   resting preview at half width each. Keep `split` relative and each repeated
   row a `group`. Its hover preview uses
   `hidden group-hover:block absolute right-0 top-0 z-20 w-1/2 pointer-events-none`
   to cover the resting preview. Keep intermediate row and list wrappers
   unpositioned so the preview anchors to `split`. The preview panels share
   dimensions and an opaque background. Keep the anchored hover panel inside
   the row's repeat scope and bind it with `$item`. Bind the resting panel
   to `/_inventoryRows/0/...` with `$state`.
5. Keep the expandable row on both widths. The title and inline detail body
   resolve from the same repeated item, so users can inspect any item without
   hover. The empty message takes over when the projection has no rows.
6. Bind **Manage inventory** to the stored array with `FileReferenceGrid`.
   Set `referenceField` to the item property inside each row and put quantity
   in `metadataFields`. Match the picker targets to the schema's reference
   targets. The browser rows use the computed array for display, while changes
   to the collection go through the native picker.

The preview uses the item record's hosted art as a contained background on a
dark stage. Inventory Showcase links to the existing gear under **Paperdoll
Inventory → Examples → Gear**. The row hover is transient. Opening a row
expands its details inline and leaves the resting preview based on the first item.

After saving, verify two different hovered rows, then open one with the keyboard.
Narrow the sheet until it switches to a single list, and check an empty inventory.
In **Manage inventory**, change a quantity and confirm the matching preview
updates. Check a gear item without artwork to verify that its text stays visible.

## Compact Inventory variant

Choose **Compact Inventory** for a list that's easier to browse on mobile.
Each row shows a small file thumbnail and its name. The thumbnail opens the
referenced file through Craft's native card interaction. At wide widths,
hover anywhere on the row to preview the item on the right. On narrow screens,
the compact rows stack above a single preview. Use **Preview item** to choose
what it shows by touch or keyboard. The rows stay the same height as you browse.

To copy the variant, take the subtree rooted at `compact-inventory` and the
schema fields it uses. It shares the carried array, empty state, management
grid, and hover preview with the first tab. Its additions are:

- **Native thumbnail.** Project `card: [row.item]` in `_inventoryRows`.
  Bind `FileReferenceGrid.items` to that one-item list in the repeat. Use
  one column, square artwork, hidden title and metadata, and no add tile.
  A 44 px wrapper sets the thumbnail width. Put the name beside the thumbnail
  as separate text so the native open-file target stays on the image.
- **Hover.** The wide repeat uses `compact-hover-row` as the hover group.
  It shares the original `hover-preview` and anchors to `compact-split`.
  The narrow repeat renders the same `compact-row` without an overlay.
- **Touch and keyboard.** Bind a native `Select` to the optional stored
  `previewItemId` and feed it the carried items from `_previewOptions`.
  `_compactPreview` finds that ID in the current rows and falls back to the
  first item if the choice is absent or has been removed. This picker saves
  the preview preference to the file and requires edit access. The row
  itself has no click action. The mobile preview uses shorter artwork and
  lets the description wrap.

Verify that clicking a thumbnail opens the right file, hovering two different
rows changes the wide preview, and the picker updates the stacked preview at
phone width. Remove the selected item and check that the first remaining item
takes its place.
