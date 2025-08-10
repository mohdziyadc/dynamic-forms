import React from "react";

function FormFieldRenderer({
  field,
  children,
}: {
  field: any;
  children: React.ReactNode;
}) {
  const findMatchingChild = (
    node: React.ReactNode
  ): React.ReactElement | null => {
    const childrenArray = React.Children.toArray(node);

    for (const child of childrenArray) {
      if (React.isValidElement(child)) {
        if (child.props.id === field.id) {
          return child;
        }

        if (child.props.children) {
          const foundChild = findMatchingChild(child.props.children);
          if (foundChild) {
            return foundChild;
          }
        }
      }
    }
    return null;
  };
  const matchingChild = findMatchingChild(children);

  if (matchingChild && React.isValidElement(matchingChild)) {
    const newProps = Object.assign({}, matchingChild.props, {
      "data-grid-pos": `${field.posX}-${field.posY}`,
      "data-colspan": field.colspan,
    });
    return React.cloneElement(matchingChild, newProps);
  }

  return null;
}

export default FormFieldRenderer;
