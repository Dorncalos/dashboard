import { Link } from 'react-router-dom';
import './chartBox.scss'
import { LuUsers } from "react-icons/lu";
import { Line, LineChart, Tooltip } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';


const ChartBox = (props) => {
  return (
    <div className='chartBox'>
      <div className="boxInfo">
        <div className="title">
            <LuUsers/>
            <span>{props.title}</span>
        </div>
        <h2>{props.number}</h2>
        <Link to={props.link} style={{color: props.color}}>
            View all
        </Link>
      </div>
      <div className="chartInfo">
        <div className="chart">


          <LineChart
            style={{ width: '99%', maxWidth: '300px', maxHeight: '100px', aspectRatio: 1.618 }}
            responsive
            data={props.chartData}
            >
              <Tooltip 
                contentStyle={{background:"transparent", border: "none"}}
                labelStyle={{display: "none"}}
                position={{x: 10, y:50}}
              />
            <Line
              type="monotone"
              dataKey={props.dataKey}
              stroke={props.color}
              strokeWidth={2}
              dot={false}
            />
            <RechartsDevtools />
          </LineChart>
            
        </div>
        <div className="texts">
            <span className="percentage" style={{color: props.percentage < 0 ? "tomato" : "limegreen"}}>{props.percentage}</span>
            <span className="duration">{props.duration}</span>
        </div>
      </div>
    </div>
  )
}

export default ChartBox
