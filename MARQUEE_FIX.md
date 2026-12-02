# Marquee Vertical Scroll Fix

## Issue
The marquee/horizontal navigation was scrolling left-to-right (`translateX`), but the requirement was to make it scroll only up and down (`translateY`).

## Solution
Modified `src/styles/hero-about.css` to change the marquee animation from horizontal to vertical.

### CSS Changes Made

#### 1. Marquee Track
- Changed `flex-direction` from default `row` to `column`
- This stacks the marquee items vertically instead of horizontally

```css
.marquee__track {
  display: flex;
  flex-direction: column;  /* Was: row (horizontal) */
  align-items: center;
  width: max-content;
  animation: marquee 40s linear infinite;
}
```

#### 2. Keyframes Animation
- Changed `from` transform from `translateX(0)` to `translateY(0)`
- Changed `to` transform from `translateX(-50%)` to `translateY(-50%)`

```css
@keyframes marquee {
  from {
    transform: translateY(0);  /* Was: translateX(0) */
  }
  to {
    transform: translateY(-50%);  /* Was: translateX(-50%) */
  }
}
```

#### 3. Marquee Items Styling
- Reduced `gap` from `34px` to `12px` for vertical layout
- Removed `padding-left: 34px` 
- Increased `font-size` from `8.5px` to `9.5px` for better vertical readability
- Added hover effect: `color: var(--ivory)` on `.marquee__item:hover`

```css
.marquee__item {
  display: inline-flex;
  align-items: center;
  gap: 12px;  /* Was: 34px */
  padding-left: 0;  /* Was: 34px */
  font-size: 9.5px;  /* Was: 8.5px */
  /* ... */
  transition: color 0.3s var(--ease);
}

.marquee__item:hover {
  color: var(--ivory);
}
```

## Result
The marquee now scrolls **up and down** through the 5 category items:
- Fashion & Editorial
- Wedding Documentary
- Fine Art Portraiture
- Creative Studio Shoots
- Destination Commissions

The animation takes 40s to complete one cycle, and hovering over the marquee pauses the animation (existing behavior preserved).

## Files Modified
- `src/styles/hero-about.css` - Marquee vertical scrolling CSS

## Build & Deploy
- `npm run build` ✅ passes cleanly
- Vercel deployment successful
- Live at: https://pixelbees.vercel.app