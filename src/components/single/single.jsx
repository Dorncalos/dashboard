import { Legend, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts"
import "./single.scss"
import { RechartsDevtools } from "@recharts/devtools"

const Single = () => {

    const data = [
    {
        name: 'Page A',
        uv: 4000,
        pv: 2400,
        amt: 2400,
    },
    {
        name: 'Page B',
        uv: 3000,
        pv: 1398,
        amt: 2210,
    },
    {
        name: 'Page C',
        uv: 2000,
        pv: 9800,
        amt: 2290,
    },
    {
        name: 'Page D',
        uv: 2780,
        pv: 3908,
        amt: 2000,
    },
    {
        name: 'Page E',
        uv: 1890,
        pv: 4800,
        amt: 2181,
    },
    {
        name: 'Page F',
        uv: 2390,
        pv: 3800,
        amt: 2500,
    },
    {
        name: 'Page G',
        uv: 3490,
        pv: 4300,
        amt: 2100,
    },
    ];

  return (
    <div className="single">
        <div className="view">
            <div className="info">
                <div className="topInfo">
                    <img src="https://randomuser.me/api/portraits/men/38.jpg" alt="" />
                    <h2>Don Carlos</h2>
                    <button>Update</button>
                </div>
                <div className="details">
                    <div className="item">
                        <span className="itemTitle">Username:</span>
                        <span className="itemValue">Don Carlos</span>
                    </div>
                    <div className="item">
                        <span className="itemTitle">Username:</span>
                        <span className="itemValue">Don Carlos</span>
                    </div>
                    <div className="item">
                        <span className="itemTitle">Username:</span>
                        <span className="itemValue">Don Carlos</span>
                    </div>
                    <div className="item">
                        <span className="itemTitle">Username:</span>
                        <span className="itemValue">Don Carlos</span>
                    </div>
                </div>
            </div>
            <hr />
            <div className="chart">

                <LineChart
                    style={{ width: '100%', maxWidth: '700px', height: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
                    responsive
                    data={data}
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
                    <Line
                        type="monotone"
                        dataKey="pv"
                        stroke="#82ca9d"
                        dot={{
                        fill: "#82ca9d",
                        }}
                        activeDot={{ r: 8, stroke: "#8884d8" }}
                    />
                    <Line
                        type="monotone"
                        dataKey="uv"
                        stroke="#ffc658"
                        dot={{
                        fill: "#ffc658",
                        }}
                        activeDot={{ stroke: "#8884d8" }}
                    />
                    <RechartsDevtools />
                </LineChart>

            </div>
        </div>
        <div className="activities">
            <h2>Lates Activities</h2>
            <ul>
                <li>
                    <div>
                        <p>Don Carlos ordered a Mahogany dinning table</p>
                        <span>3 days ago</span>
                    </div> 
                </li>
                <li>
                    <div>
                        <p>Don Carlos ordered a Mahogany dinning table</p>
                        <span>3 days ago</span>
                    </div> 
                </li>
                <li>
                    <div>
                        <p>Don Carlos ordered a Mahogany dinning table</p>
                        <span>3 days ago</span>
                    </div> 
                </li>
                <li>
                    <div>
                        <p>Don Carlos ordered a Mahogany dinning table</p>
                        <span>3 days ago</span>
                    </div> 
                </li>
                <li>
                    <div>
                        <p>Don Carlos ordered a Mahogany dinning table</p>
                        <span>3 days ago</span>
                    </div> 
                </li>
                <li>
                    <div>
                        <p>Don Carlos ordered a Mahogany dinning table</p>
                        <span>3 days ago</span>
                    </div> 
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Single
