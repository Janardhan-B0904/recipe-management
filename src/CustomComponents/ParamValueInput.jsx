import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Form, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import DynamicParamValue from "./DynamicParamValue";

function ParamValueInput({ BgColor, data, isReadOnly,formik }) {
  console.log(JSON.stringify(data),"datta1234");
 const getPropertyValue = (propertyName) => {
    if (Array.isArray(data?.Properties)) {
      const property = data.Properties.find(prop => prop.PropertyName === propertyName);
      return property ? property.PropertyValue : '';
    }
    return '';
  };
  console.log(JSON.stringify(data?.Options),"data?.Options");

  

  const mergeData = (data) => {
    const result = [];
    for (let i = 0; i < data.length; i += 2) {
      if (i + 1 < data.length) {
        const mergedText = data[i].Text;
        const mergedValue = data[i + 1].Text;
        result.push({ Text: mergedText, Value: mergedValue });
      }
    }
    return result;
  };

  const [mergedData, setMergedData] = useState([]);

  useEffect(() => {
    const mergedResult = mergeData(data?.Options);
    setMergedData(mergedResult);
  }, []);

  return (
    <Box
      backgroundColor={BgColor}
      border="1px solid white "
      padding="20px"
      borderRadius="15px"
    >
      <Box  display="grid"
        gridTemplateColumns="repeat(3, 1fr)"
        alignItems="baseline"
        gap={5}
        marginLeft="2%">
        <Form.Group as={Row} controlId="TagName">
          <Form.Label className="lblHdrclass required">Tag Name</Form.Label>

          <Form.Control
            type="text"
            name="MaterialName"
            autoComplete="off"
            value={data?.TagName}
            placeholder="Tag Name"
            readOnly
          />
        </Form.Group>
        <Form.Group as={Row} controlId="Tag Address">
          <Form.Label className="lblHdrclass required">Tag Address</Form.Label>

          <Form.Control
            type="text"
            name="MaterialName"
            autoComplete="off"
            maxLength={30}
            placeholder="Tag Address"
            value={data?.TagAddress}
            readOnly
          />
        </Form.Group>
        <DynamicParamValue data={data} isReadOnly={isReadOnly} />

      </Box>

      <Box  
      
        >
         {data?.ControlTypeName && (
        <>
         {data?.ControlTypeName === "Numerical Input" ? (
        <Box
          display="grid"
          gridTemplateColumns="repeat(4, 1fr)"
          gap={5}
          marginLeft="1%"
        >
          <Form.Group as={Row}>
            <Form.Label className="lblHdrclass required">Unit of Measure</Form.Label>
            <Form.Control
              style={{ marginLeft: "10px" }}
              type="text"
              name="UnitofMeasure"
              placeholder="Enter Unit of Measure"
              value={data?.Properties["Unit of Measure"] ||getPropertyValue("Unit of Measure")}
              autoComplete="off"
              maxLength={30}
              readOnly
            />
          </Form.Group>
          <Form.Group as={Row}>
            <Form.Label className="lblHdrclass required">Number of Decimal Places</Form.Label>
            <Form.Control
              style={{ marginLeft: "10px" }}
              type="number"
              name="DecimalPlaces"
              placeholder="Select Number of Decimal Places"
              value={data?.Properties["Number of Decimal Places"] ||getPropertyValue("Number of Decimal Places")}
              autoComplete="off"
              readOnly
              min={0}
              max={30}
            />
          </Form.Group>
          <Form.Group as={Row}>
            <Form.Label className="lblHdrclass required">Minimum Value</Form.Label>
            <Form.Control
              style={{ marginLeft: "10px" }}
              type="text"
              name="MinimumValue"
              placeholder="Enter Minimum Value"
              value={data?.Properties["Minimum Value"]||getPropertyValue("Minimum Value")}
              autoComplete="off"
              maxLength={30}
              readOnly
            />
          </Form.Group>
          <Form.Group as={Row}>
            <Form.Label className="lblHdrclass required">Maximum Value</Form.Label>
            <Form.Control
              style={{ marginLeft: "10px" }}
              type="text"
              name="Maximumvalue"
              placeholder="Enter Maximum Value"
              value={data?.Properties["Maximum Value"]||getPropertyValue("Maximum Value")}
              autoComplete="off"
              maxLength={30}
              readOnly
            />
          </Form.Group>
        </Box>
      )  : (
            <>
              {data?.ControlTypeName ==="Integer Dropdown"  ? (
                <div>
                  {mergedData?.map((field, index) => (
                    <Box
                    display="grid"
                    gridTemplateColumns="repeat(3, 1fr)"
                    gap={5}
                    marginLeft="1%"
                      key={index}
                    >
                      <Form.Group as={Row}>
                        <Form.Label className="lblHdrclass required">
                          Text
                        </Form.Label>
                        <Form.Control
                          style={{ marginLeft: "10px" }}
                          type="text"
                          name="DropText"
                          placeholder="Enter your description"
                          value={field["Text"]}
                          autoComplete="off"
                          maxLength={30}
                           readOnly
                        />
                      </Form.Group>
                      <Form.Group as={Row}>
                        <Form.Label className="lblHdrclass required">
                          Value
                        </Form.Label>
                        <Form.Control
                          style={{ marginLeft: "10px" }}
                          type="text"
                          name="Dropvalue"
                          placeholder="Enter your Value"
                          value={field["Value"]}
                          autoComplete="off"
                          maxLength={30}
                           readOnly
                        />
                      </Form.Group>
                      
                    </Box>
                  ))}
                </div>
              ) : (
                
                <Box
                display="grid"
                gridTemplateColumns="repeat(4, 1fr)"
                gap={5}
                marginLeft="1%"
              
                >
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      True Text
                    </Form.Label>

                    <Form.Control
                      style={{ marginLeft: "10px" }}
                      type="text"
                      name="TrueText"
                      placeholder="Enter your description"
                      value={data?.Properties["True Text"]}
                      autoComplete="off"
                     
                      maxLength={30}
                      readOnly
                    />
                   
                  </Form.Group>{" "}
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      Value
                    </Form.Label>

                    <Form.Control
                      style={{ marginLeft: "10px" }}
                      type="text"
                      name="TrueValues"
                      placeholder="Enter your Value"
                      value={data?.Properties["True Value"]}
                      autoComplete="off"
                     
                      maxLength={30}
                    />
                   
                  </Form.Group>
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      False Text
                    </Form.Label>

                    <Form.Control
                      style={{ marginLeft: "10px" }}
                      type="text"
                      name="FalseText"
                      placeholder="Enter your description"
                      value={data?.Properties["False Text"]}
                      autoComplete="off"
                     
                      maxLength={30}
                       readOnly
                    />
                   
                  </Form.Group>{" "}
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      Value
                    </Form.Label>

                    <Form.Control
                      style={{ marginLeft: "10px" }}
                      type="text"
                      name="FalseValues"
                      placeholder="Enter your Value"
                      value={data?.Properties["False Value"]}
                      autoComplete="off"
                     
                      maxLength={30}
                       readOnly
                    />
                   
                  </Form.Group>
                </Box>
              )}
            </>
          )}
        </>
      )}
      </Box>
    </Box>
  );
}

export default ParamValueInput;
