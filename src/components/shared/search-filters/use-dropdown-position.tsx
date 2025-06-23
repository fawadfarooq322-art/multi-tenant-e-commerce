export function useDropdownPosition(
  ref: React.RefObject<HTMLDivElement | null>
) {
  const getDropdownPosition = () => {
    if (!ref.current) return { top: 0, left: 0 };

    const rect = ref.current.getBoundingClientRect();

    const dropdownWidth = 240; // Width of the dropdown (240px = w-60)

    // Calculate the initial position
    let left = rect.left + window.scrollX;
    const top = rect.bottom + window.scrollY;

    // Check if the dropdown would go off the right edge of the screen
    if (left + dropdownWidth > window.innerWidth) {
      // Align to right edge of button instead
      left = rect.right + window.scrollX - dropdownWidth;

      // If still off the screen, align to left edge of viewport with some padding
      if (left < 0) {
        left = window.innerWidth - dropdownWidth - 16;
      }
    }

    // Ensure dropdown doesn't go off the left edge of the screen
    if (left < 0) {
      left = 16;
    }

    // Ensure dropdown doesn't go off the top of the screen

    return { top, left };
  };

  return { getDropdownPosition };
}
