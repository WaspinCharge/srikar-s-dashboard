import React from "react";
import {
  SparklineComponent,
  Inject,
  SparklineTooltip,
} from "@syncfusion/ej2-react-charts";
class SparkLine extends React.PureComponent {
  render() {
    const { id, height, width, color, data, type, currentColor } = this.props;
    if (!data || data.length === 0) {
      return <div id={`${id}-placeholder`} style={{ height, width }} />;
    }
    return (
      <div id={`${id}-container`} className="w-full h-full">
        <SparklineComponent
          id={id}
          height={height}
          width={width}
          lineWidth={1}
          valueType="Numeric"
          fill={color}
          border={{ color: currentColor, width: 2 }}
          dataSource={data}
          xName="x"
          yName="yval"
          type={type}
          tooltipSettings={{
            visible: true,
            // eslint-disable-next-line no-template-curly-in-string
            format: "${x} : data ${yval}",
            trackLineSettings: {
              visible: true,
            },
          }}
        >
          {data && data.length > 0 && <Inject services={[SparklineTooltip]} />}
        </SparklineComponent>
      </div>
    );
  }
}
export default SparkLine;
