import { Legend, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts"
import "./single.scss"
import { RechartsDevtools } from "@recharts/devtools"

const Single = (props) => {

  return (
    <div className="single">
        <div className="view">
            <div className="info">
                <div className="topInfo">
                    {props.image && <img src={props.image} alt="" />}
                    <h2>{props.title}</h2>
                    <button>Update</button>
                </div>
                <div className="details">
                    {Object.entries(props.info).map((item) => (
                        <div className="item" key={item[0]}>
                            <span className="itemTitle">{item[0]}:</span>
                            <span className="itemValue">{item[1]}</span>
                        </div>
                    ))
}
                </div>
            </div>
            <hr />
            { props.chart && <div className="chart">
                <LineChart
                    style={{ width: '100%', maxWidth: '700px', height: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
                    responsive
                    data={props.chart.data}
                    margin={{
                        top: 5,
                        right: 0,
                        left: 0,
                        bottom: 5,
                    }}
                    >
                    <XAxis dataKey="name" stroke="#8884d8" />
                    <YAxis width="auto" stroke="#8884d8" />
                    <Tooltip
                        cursor={{
                        stroke: 'var(--color-border-2)',
                        }}
                        contentStyle={{
                        backgroundColor: 'var(--color-surface-raised)',
                        borderColor: 'var(--color-border-2)',
                        }}
                    />
                    <Legend />
                    {props.chart.dataKeys.map((dataKey) => (
                        <Line
                            type="monotone"
                            dataKey={dataKey.name}
                            stroke={dataKey.color}
                            dot={{
                            fill: `${dataKey.color}`,
                            }}
                            activeDot={{ stroke: "#8884d8" }}
                        />
                    ))}
                    <RechartsDevtools />
                </LineChart>
            </div>}
        </div>
        <div className="activities">
            <h2>Latest Activities</h2>
            {props.activities && <ul>
                {props.activities.map((activity) => (
                    <li>
                        <div>
                            <p>{activity.text}</p>
                            <span>{activity.time}</span>
                        </div> 
                    </li>
                ))}
            </ul>}
        </div>
    </div>
  )
}

export default Single
