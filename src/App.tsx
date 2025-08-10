import * as React from "react";
import "antd/dist/antd.css";
import {
  Form,
  Input,
  Select,
  Button,
  Checkbox,
  Radio,
  Switch,
  DatePicker,
  InputNumber,
  Slider,
  Rate,
  Row,
  Col,
  Card,
} from "antd";
import type { FormComponentProps } from "antd/lib/form";
import "./App.css";
import FormGridContainer from "./FormGridContainer";

// Type definitions for our form field config
interface FormFieldConfig {
  id: string;
  type: string;
  label: string;
  posX: number; // Position X in the grid (column index)
  posY: number; // Position Y in the grid (row index)
  width?: number; // Width in grid columns (for positioning) (optional)
  colspan?: number; // How many columns this field spans visually (optional)
  options?: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
}

// CSS Styles for form fields
const styles = {
  formField: {
    marginBottom: "15px",
    padding: "10px",
    borderRadius: "4px",
  },
  label: {
    fontWeight: "bold",
    marginBottom: "5px",
    display: "block",
  },
  formItem: {
    marginBottom: "20px",
  },
  card: {
    marginBottom: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.09)",
  },
};

// Props interface for our App component
// Adding a custom field to make the interface not equivalent to its supertype
interface AppProps extends FormComponentProps {
  extraProp?: string;
}

// App class component with proper typing for Ant Design v3
class AppComponent extends React.Component<AppProps> {
  // Define all form fields
  formFields: FormFieldConfig[] = [
    {
      id: "name",
      type: "input",
      label: "Full Name",
      posX: 0,
      posY: 2,
      width: 100,
      colspan: 2,
      placeholder: "Enter your full name",
      required: true,
    },
    {
      id: "email",
      type: "input",
      label: "Email Address",
      posX: 1,
      posY: 2,
      width: 100,
      colspan: 2,
      placeholder: "your@email.com",
      required: true,
    },
    {
      id: "phone",
      type: "input",
      label: "Phone Number",
      posX: 1,
      posY: 1,
      width: 100,
      placeholder: "+1 (234) 567-8901",
    },
    {
      id: "age",
      type: "number",
      label: "Age",
      posX: 1,
      posY: 0,
      width: 100,
      placeholder: "Enter your age",
    },
    {
      id: "gender",
      type: "radio",
      label: "Gender",
      posX: 0,
      posY: 0,
      width: 100,
      colspan: 2,
      options: [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
        { value: "other", label: "Other" },
      ],
    },
    {
      id: "country",
      type: "select",
      label: "Country",
      posX: 0,
      posY: 1,
      width: 100,
      options: [
        { value: "usa", label: "United States" },
        { value: "canada", label: "Canada" },
        { value: "uk", label: "United Kingdom" },
        { value: "australia", label: "Australia" },
        { value: "india", label: "India" },
      ],
    },
    {
      id: "subscription",
      type: "checkbox",
      label: "Subscribe to newsletter",
      posX: 0,
      posY: 3,
      width: 100,
    },
    {
      id: "notifications",
      type: "switch",
      label: "Enable Notifications",
      posX: 1,
      posY: 3,
      width: 100,
    },
    {
      id: "dob",
      type: "datepicker",
      label: "Date of Birth",
      posX: 0,
      posY: 4,
      width: 100,
    },
    {
      id: "salary",
      type: "slider",
      label: "Expected Salary",
      posX: 1,
      posY: 4,
      width: 100,
    },
    {
      id: "rating",
      type: "rate",
      label: "Rate our service",
      posX: 0,
      posY: 5,
      width: 100,
    },
    {
      id: "bio",
      type: "textarea",
      label: "Biography",
      posX: 1,
      posY: 5,
      width: 100,
      placeholder: "Tell us about yourself",
    },
    {
      id: "website",
      type: "input",
      label: "Website URL",
      posX: 0,
      posY: 6,
      width: 100,
      placeholder: "https://",
    },
    {
      id: "skills",
      type: "select",
      label: "Skills",
      posX: 1,
      posY: 6,
      width: 100,
      options: [
        { value: "react", label: "React" },
        { value: "angular", label: "Angular" },
        { value: "vue", label: "Vue" },
        { value: "nodejs", label: "Node.js" },
        { value: "python", label: "Python" },
      ],
    },
    {
      id: "experience",
      type: "number",
      label: "Years of Experience",
      posX: 0,
      posY: 7,
      width: 100,
    },
    {
      id: "resume",
      type: "input",
      label: "Resume Link",
      posX: 1,
      posY: 7,
      width: 100,
      placeholder: "https://drive.google.com/...",
    },
    {
      id: "group_check",
      type: "checkbox",
      label: "Resume Link",
      posX: 1,
      posY: 8,
      width: 100,
      colspan: 1,
    },
  ];

  state = {
    userFormFields: this.formFields,
  };
  // Function to render the appropriate form field based on type
  renderFormField = (field: FormFieldConfig) => {
    const { getFieldDecorator } = this.props.form;

    switch (field.type) {
      case "input":
        return getFieldDecorator(field.id)(
          <Input placeholder={field.placeholder} />
        );
      case "textarea":
        return getFieldDecorator(field.id)(
          <Input.TextArea placeholder={field.placeholder} rows={4} />
        );
      case "select":
        return getFieldDecorator(field.id)(
          <Select
            placeholder={field.placeholder || "Select an option"}
            style={{ width: "100%" }}
          >
            {field.options &&
              field.options.map((option) => (
                <Select.Option key={option.value} value={option.value}>
                  {option.label}
                </Select.Option>
              ))}
          </Select>
        );
      case "checkbox":
        return getFieldDecorator(field.id, {
          valuePropName: "checked",
        })(<Checkbox>{field.label}</Checkbox>);
      case "radio":
        return getFieldDecorator(field.id)(
          <Radio.Group>
            {field.options &&
              field.options.map((option) => (
                <Radio key={option.value} value={option.value}>
                  {option.label}
                </Radio>
              ))}
          </Radio.Group>
        );
      case "switch":
        return getFieldDecorator(field.id, {
          valuePropName: "checked",
        })(<Switch />);
      case "datepicker":
        return getFieldDecorator(field.id)(
          <DatePicker style={{ width: "100%" }} />
        );
      case "number":
        return getFieldDecorator(field.id)(
          <InputNumber
            placeholder={field.placeholder}
            style={{ width: "100%" }}
          />
        );
      case "slider":
        return getFieldDecorator(field.id)(
          <Slider min={0} max={100} defaultValue={50} />
        );
      case "rate":
        return getFieldDecorator(field.id)(<Rate defaultValue={3} />);
      default:
        return getFieldDecorator(field.id)(
          <Input placeholder={field.placeholder} />
        );
    }
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    this.props.form.validateFields(
      (err: Error | null, values: Record<string, unknown>) => {
        if (!err) {
          console.log("Received values of form: ", values);
        }
      }
    );
  };

  handleFormFieldChange = () => {
    const userFormFields = this.formFields.map((field, idx) => ({
      ...field,
      width: idx % 2 === 0 ? 1 : 2,
      colspan: idx % 2 === 0 ? 1 : 2,
      posX: idx % 2 === 0 ? (idx + 1) / 2 : Math.floor(idx / 2),
      posY: idx % 2 === 0 ? 1 : 0, // Adjust posX based on index
    }));
    this.setState({
      userFormFields: userFormFields,
    });
  };

  // Helper method to get a field at specific grid coordinates
  getFieldAt = (row: number, col: number): FormFieldConfig | undefined => {
    return this.state.userFormFields.find(
      (field) => field.posY === row && field.posX === col
    );
  };

  // Helper method to render a field at specific grid coordinates
  renderFieldAtPosition = (row: number, col: number) => {
    const field = this.getFieldAt(row, col);
    if (!field) {
      return (
        <div
          style={{
            height: "100%",
            border: "1px dashed #d9d9d9",
            borderRadius: "4px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#d9d9d9",
          }}
        >
          {`Cell (${col}, ${row})`}
        </div>
      );
    }

    return (
      <Form.Item
        label={field.type !== "checkbox" ? field.label : ""}
        required={field.required}
        style={{
          ...styles.formItem,
          width: field.width ? `${field.width * 100}%` : "100%",
        }}
      >
        {this.renderFormField(field)}
      </Form.Item>
    );
  };

  render() {
    // Create a grid with 8 rows
    const GRID_ROWS = 8;
    const GRID_COLS = 2;

    // Sort fields by their position (first by Y then by X)
    const sortedFields = [...this.state.userFormFields].sort((a, b) => {
      if (a.posY !== b.posY) {
        return a.posY - b.posY;
      }
      return a.posX - b.posX;
    });

    // Create an empty grid representation
    const grid: Array<Array<FormFieldConfig | null>> = Array(GRID_ROWS)
      .fill(null)
      .map(() => Array(GRID_COLS).fill(null));

    // Place fields in the grid based on their coordinates
    sortedFields.forEach((field) => {
      if (field.posY < GRID_ROWS && field.posX < GRID_COLS) {
        grid[field.posY][field.posX] = field;
      } else {
        console.warn(`Field ${field.id} is out of grid bounds:`, field);
      }
    });

    // Debug: Log the grid to see what we're getting
    console.log("Form Field Grid:", grid);

    return (
      <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
        <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
          Individual Form Field Arrangement
        </h1>

        <Form onSubmit={this.handleSubmit} layout="vertical">
          <FormGridContainer
            formFields={this.state.userFormFields}
            gridRows={9}
            gridCols={2}
          >
            <Card title="Form Fields" style={styles.card}>
              {/* Row 1: Gender and Age Fields */}
              <Row gutter={16} style={{ marginBottom: "16px" }}>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "gender"
                  ) && (
                    <Form.Item
                      label="Gender"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "gender"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "gender"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="gender"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "gender"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "age"
                  ) && (
                    <Form.Item
                      label="Age"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "age"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "age"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="age"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "age"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
              </Row>

              {/* Row 2: Email and Phone Fields */}
              <Row gutter={16} style={{ marginBottom: "16px" }}>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "email"
                  ) && (
                    <Form.Item
                      label="Email Address"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "email"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "email"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="email"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "email"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "phone"
                  ) && (
                    <Form.Item
                      label="Phone Number"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "phone"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "phone"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="phone"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "phone"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
              </Row>

              {/* Row 3: Name and Country Fields */}
              <Row gutter={16} style={{ marginBottom: "16px" }}>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "name"
                  ) && (
                    <Form.Item
                      label="Full Name"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "name"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "name"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="name"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "name"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "country"
                  ) && (
                    <Form.Item
                      label="Country"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "country"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "country"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="country"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "country"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
              </Row>

              {/* Row 4: Subscription and Notifications Fields */}
              <Row gutter={16} style={{ marginBottom: "16px" }}>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "subscription"
                  ) && (
                    <Form.Item
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "subscription"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="subscription"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "subscription"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "notifications"
                  ) && (
                    <Form.Item
                      label="Enable Notifications"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "notifications"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "notifications"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="notifications"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "notifications"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
              </Row>

              {/* Row 5: DOB and Salary Fields */}
              <Row gutter={16} style={{ marginBottom: "16px" }} id="dob">
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "dob"
                  ) && (
                    <Form.Item
                      label="Date of Birth"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "dob"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "dob"
                          )?.width || 1 * 100
                        }%`,
                      }}
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "dob"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "salary"
                  ) && (
                    <Form.Item
                      label="Expected Salary"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "salary"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "salary"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      // id="salary"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "salary"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
              </Row>

              {/* Row 6: Rating and Bio Fields */}
              <Row gutter={16} style={{ marginBottom: "16px" }}>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "rating"
                  ) && (
                    <Form.Item
                      label="Rate our service"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "rating"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "rating"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="rating"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "rating"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "bio"
                  ) && (
                    <Form.Item
                      label="Biography"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "bio"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "bio"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="bio"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "bio"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
              </Row>

              {/* Row 7: Website and Skills Fields */}
              <Row gutter={16} style={{ marginBottom: "16px" }}>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "website"
                  ) && (
                    <Form.Item
                      label="Website URL"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "website"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "website"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="website"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "website"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "skills"
                  ) && (
                    <Form.Item
                      label="Skills"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "skills"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "skills"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="skills"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "skills"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
              </Row>

              {/* Row 8: Experience and Resume Fields */}
              <Row gutter={16} style={{ marginBottom: "16px" }}>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "experience"
                  ) && (
                    <Form.Item
                      label="Years of Experience"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "experience"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "experience"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="experience"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "experience"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
                <Col span={12} style={{ minHeight: "80px" }}>
                  {this.state.userFormFields.find(
                    (field) => field.id === "resume"
                  ) && (
                    <Form.Item
                      label="Resume Link"
                      required={
                        this.state.userFormFields.find(
                          (field) => field.id === "resume"
                        )?.required
                      }
                      style={{
                        ...styles.formItem,
                        width: `${
                          this.state.userFormFields.find(
                            (field) => field.id === "resume"
                          )?.width || 1 * 100
                        }%`,
                      }}
                      id="resume"
                    >
                      {this.renderFormField(
                        this.state.userFormFields.find(
                          (field) => field.id === "resume"
                        )!
                      )}
                    </Form.Item>
                  )}
                </Col>
              </Row>
              <Row>
                <Col>
                  <div
                    style={{
                      marginTop: "20px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "start",
                    }}
                    id="group_check"
                  >
                    <Form.Item>
                      {this.props.form.getFieldDecorator("terms", {
                        valuePropName: "checked",
                      })(
                        <Checkbox>I agree to the Terms and Conditions</Checkbox>
                      )}
                    </Form.Item>
                    <Form.Item>
                      {this.props.form.getFieldDecorator("privacy", {
                        valuePropName: "checked",
                      })(<Checkbox>I accept the Privacy Policy</Checkbox>)}
                    </Form.Item>
                    <Form.Item>
                      {this.props.form.getFieldDecorator("marketing", {
                        valuePropName: "checked",
                      })(
                        <Checkbox>I want to receive marketing emails</Checkbox>
                      )}
                    </Form.Item>
                    <Form.Item>
                      {this.props.form.getFieldDecorator("updates", {
                        valuePropName: "checked",
                      })(<Checkbox>Send me product updates</Checkbox>)}
                    </Form.Item>
                  </div>
                </Col>
              </Row>
            </Card>
          </FormGridContainer>
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              onClick={this.handleFormFieldChange}
            >
              Submit Form
            </Button>
          </div>
        </Form>
      </div>
    );
  }
}

// Create the wrappedComponent with Form.create()
const App = Form.create<AppProps>()(AppComponent);

export default App;
