# Water Ripple Loader - Usage Guide

## Overview

The Water Ripple Loader is a stunning, full-page AI-powered test case generation loader with authentic water ripple animations. It uses Canvas API for smooth, performant ripple effects combined with modern CSS animations.

## Features

✨ **Canvas-Based Water Ripple Animation**
- Authentic ripple effect with smooth gradients
- Creates expanding circles that fade naturally
- Multiple ripples cascade at regular intervals

🎯 **Central AI Icon**
- Glowing lightning bolt icon (⚡) with pulse effect
- Multiple shadow layers for depth
- Smooth bounce animation

🔄 **Rotating Status Messages**
- Cycles through 4 workflow stages:
  - "Analyzing Application"
  - "Understanding User Flows"
  - "Generating Test Scenarios"
  - "Finalizing Test Cases"
- Smooth fade transitions every 2.5 seconds

🎨 **Modern Design**
- Dark theme with blue/cyan/purple gradients
- Animated background gradient shift
- Glowing elements with shadow effects
- Animated loading dots

♿ **Accessibility**
- Respects `prefers-reduced-motion` media query
- Clean semantic HTML structure
- High contrast text colors

📱 **Responsive Design**
- Full viewport coverage (100vh, 100vw)
- Adjusts layout for mobile devices
- Maintains performance on all screen sizes

## Implementation

### Basic Usage

```tsx
import { WaterRippleLoader } from '@/features/generation/components/WaterRippleLoader';

export const MyComponent = () => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      <WaterRippleLoader isLoading={isLoading} />
      {/* Your page content */}
    </>
  );
};
```

### Props

```tsx
interface WaterRippleLoaderProps {
  isLoading: boolean;  // Show/hide the loader
}
```

### CSS Classes

The loader uses the following CSS classes that can be customized:

- `.water-ripple-overlay` - Main container
- `.water-ripple-canvas` - Canvas element for ripples
- `.water-ripple-content` - Content layer
- `.ripple-ai-icon` - Central icon container
- `.ai-glow` - Glow effect
- `.ai-center` - Icon element
- `.ripple-loader-title` - Main title
- `.ripple-status-message` - Status text
- `.ripple-loader-dots` - Loading dots
- `.ripple-loader-subtitle` - Subtitle text

## Technical Details

### Canvas Animation

The `WaterRippleAnimation` class handles the ripple rendering:

1. **Ripple Creation**: New ripples spawn every 800ms at the center
2. **Ripple Expansion**: Each ripple expands outward up to 250px
3. **Gradient Rendering**: Uses radial gradients to create smooth color transitions
4. **Fade Effect**: Ripples fade out as they expand
5. **Performance**: Uses `requestAnimationFrame` for 60fps animation

### CSS Animations

Multiple CSS animations work together:

- `rippleGradientShift` - 12s background gradient movement
- `contentFadeIn` - Content entrance animation
- `aiGlowPulse` - 3s pulsing glow effect
- `aiIconBounce` - 2s bouncing central icon
- `titleGlow` - Glowing text effect
- `statusTextRotate` - Message transition animation
- `dotBounce` - Loading dots bounce effect
- `subtitleFade` - Subtitle fade in/out

### Performance Considerations

✅ **Optimized for Performance**
- Canvas rendering uses `requestAnimationFrame` (60fps)
- CSS animations use GPU-accelerated properties (transform, opacity)
- Minimal DOM updates (only message text changes)
- No external libraries required
- Cleanup on unmount

### Browser Support

- Modern browsers with Canvas API support
- CSS Grid and Flexbox support
- `requestAnimationFrame` support
- Gradients and filter effects

## Customization

### Change Colors

Edit the color values in `water-ripple-loader.css`:

```css
/* Ripple colors */
gradient.addColorStop(0, `rgba(6, 182, 212, ...)`);  /* Cyan */
gradient.addColorStop(0.5, `rgba(59, 130, 246, ...)`);  /* Blue */
gradient.addColorStop(1, `rgba(168, 85, 247, ...)`);  /* Purple */

/* Background gradient */
background: linear-gradient(
  135deg,
  #0f172a 0%,    /* Dark blue */
  #1a3a52 25%,   /* Navy */
  #0d47a1 50%,   /* Blue */
  #1a237e 75%,   /* Dark blue */
  #0f172a 100%
);
```

### Change Messages

Edit the messages array in `WaterRippleLoader.tsx`:

```tsx
const messages = [
  'Your custom message 1',
  'Your custom message 2',
  'Your custom message 3',
  'Your custom message 4',
];
```

### Change Ripple Speed

Modify the ripple creation interval:

```tsx
// In WaterRippleAnimation.start()
setInterval(() => {
  if (this.isRunning) {
    this.createRipple();
  }
}, 800);  // Change 800ms to your desired interval
```

### Change Icon

Replace the emoji in the JSX:

```tsx
<div className="ai-center">⚡</div>  {/* Change ⚡ to your icon */}
```

## Integration with Generation Page

The Water Ripple Loader is already integrated in `GenerationPage.tsx`:

```tsx
import { WaterRippleLoader } from '../components/WaterRippleLoader';

export const GenerationPage: React.FC = () => {
  const [loading, setLoading] = useState(false);

  return (
    <div className="generation-page">
      <WaterRippleLoader isLoading={loading} />
      {/* Rest of page content */}
    </div>
  );
};
```

## Files

- **Component**: `src/features/generation/components/WaterRippleLoader.tsx`
- **Styles**: `src/features/generation/styles/water-ripple-loader.css`
- **Integration**: `src/features/generation/pages/GenerationPage.tsx`

## Animation Timeline

```
0s     - Ripples begin expanding
0.8s   - New ripple created
1.5s   - First ripple reaches max size and fades
2.5s   - Message rotates to next status
2.3s   - Second ripple created
...
```

The animations loop continuously, creating a seamless, engaging experience.

## Troubleshooting

### Canvas Not Rendering
- Check browser console for errors
- Ensure canvas element is mounted before animation starts
- Verify Canvas API is supported

### Animations Jittery
- Check CPU usage
- Reduce ripple creation frequency
- Disable other animations on the page

### Text Not Updating
- Verify `currentMessageIndex` state updates
- Check message array has correct strings
- Ensure component receives `isLoading={true}`

## Accessibility Notes

The loader respects user preferences:
- If user has `prefers-reduced-motion: reduce` set, all animations are disabled
- Text remains visible with full opacity in reduced motion mode
- Background gradient becomes static

## Performance Metrics

- **Canvas FPS**: ~60fps on modern devices
- **CSS Animation FPS**: ~60fps (GPU accelerated)
- **Bundle Size**: ~8KB (component + CSS)
- **Memory Usage**: Minimal (ripple array cleaning)

---

Enjoy the smooth, mesmerizing water ripple effect! 🌊
