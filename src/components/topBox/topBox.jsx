import { topDealUsers } from '../../data'
import './topBox.scss'

const TopBox = () => {
  return (
    <div className="topBox">
      <h2>Top Deals</h2>
      <div className="list">
        {topDealUsers.map((user)=>(
            <div className="item" key={user.id}>
                <div className="user">
                    <img src={user.avatar} alt="" />
                    <div className="texts">
                        <span className="name">{user.name}</span>
                        <span className="email">{user.email}</span>
                    </div>
                </div>
                <span className="amount">{user.sales}</span>
            </div>
        ))
        }
      </div>
    </div>
  )
}

export default TopBox
