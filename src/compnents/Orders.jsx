import axios from "axios";
import { useState, useEffect } from "react";

const Orders = () => {
  let [allOrders, setAllOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3002/allorders").then((res) => {
      setAllOrders(res.data);
    });
  }, []);

  return (
    <div>
      <h3 className="title">All Orders ({allOrders.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Order ID</th>
            <th>Name</th>
            <th>Qty.</th>
            <th>Price</th>
            <th>Mode</th>
          </tr>

          {allOrders.map((stock, index) => {
            return (
              <tr key={index}>
                <td>{stock._id}</td>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.price}</td>
                <td>{stock.mode}</td>
              </tr>
            );
          })}
        </table>
      </div>
    </div>
  );
};

export default Orders;
