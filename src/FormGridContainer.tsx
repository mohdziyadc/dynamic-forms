import { Col, Row } from "antd";
import React, { useMemo } from "react";
import FormFieldRenderer from "./FormFieldRenderer";

const FormGridContainer = ({
  formFields,
  gridRows,
  gridCols,
  children,
  gutter = [16, 16],
}) => {
  const grid = useMemo(() => {
    const newGrid = Array(gridRows)
      .fill(null)
      .map(() => Array(gridCols).fill(null));

    const sortedFields = [...formFields].sort((a, b) => {
      if (a.posY !== b.posY) return a.posY - b.posY;
      return a.posX - b.posX;
    });

    sortedFields.forEach((field) => {
      const rowIndex = field.posY;
      const colIndex = field.posX;

      if (rowIndex < gridRows && colIndex < gridCols) {
        newGrid[rowIndex][colIndex] = field;
        console.log(`Placed ${field.id} at (${colIndex}, ${rowIndex})`);
      } else {
        console.log(
          `Field ${field.id} is out of bounds: (${colIndex}, ${rowIndex})`
        );
      }
    });

    console.log(newGrid);

    return newGrid;
  }, [formFields, gridRows, gridCols]);

  return (
    <div>
      {grid.map((row, rowIndex) => (
        <Row key={`row-${rowIndex}`} gutter={24}>
          {row.map((field, colIndex) => {
            if (!field) {
              return (
                <Col key={`col-${colIndex}-${rowIndex}`} span={24 / gridCols}>
                  {/* Empty cell */}
                </Col>
              );
            }
            const colSpan = Math.round((24 / gridCols) * (field.colspan || 1));
            return (
              <Col
                key={`col-${colIndex}-${rowIndex}`}
                span={colSpan}
                style={{
                  minHeight: "80px",
                }}
              >
                <FormFieldRenderer field={field} children={children} />
              </Col>
            );
          })}
        </Row>
      ))}
    </div>
  );
};

export default FormGridContainer;
