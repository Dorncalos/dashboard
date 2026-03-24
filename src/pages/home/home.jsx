import BarChartBox from '../../components/barChartBox/barChartBox';
import ChartBox from '../../components/chartBox/chartBox';
import DeviceChartBox from '../../components/deviceChart/deviceChart';
import RevenueChartBox from '../../components/revenueChartBox/revenueChartBox';
import TopBox from '../../components/topBox/topBox';
import { barChartBoxRevenue, barChartBoxVisit, chartBoxConversion, chartBoxProduct, chartBoxUser } from '../../data';
import './home.scss';

const Home = () => {
  return (
    <div className='home'>
      <div className="box box1"><TopBox/></div>
      <div className="box box2"><ChartBox {...chartBoxUser} /></div>
      <div className="box box3"><ChartBox {...chartBoxProduct} /></div>
      <div className="box box4"><DeviceChartBox/></div>
      <div className="box box5"><ChartBox {...chartBoxConversion}/></div>
      <div className="box box6"><ChartBox {...barChartBoxRevenue} /></div>
      <div className="box box7"><RevenueChartBox/></div>
      <div className="box box8"><BarChartBox {...barChartBoxVisit} /></div>
      <div className="box box9"><BarChartBox {...barChartBoxRevenue} /></div>
    </div>
  )
}

export default Home
