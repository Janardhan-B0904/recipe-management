const colourStyles = {
    option: (styles, { data, isDisabled, isFocused, isSelected }) => {
      return {
        ...styles,
        backgroundColor: isFocused ? "#0096fb" : null,
        color: isFocused ? "#fff" : null,
      };
    },
  };
  
  export default colourStyles;
  