/*
 * @Author: Jin Xing
 * @Date: 2021-12-05 11:21:31
 * @LastEditTime: 2021-12-05 16:15:01
 * @LastEditors: Jin Xing
 * @Description:
 */
import React from 'react';
import './index.css';
// import { Space } from 'antd';
const Topology = () => {
  const data = [
    { id: 1, title: 1 },
    { id: 2, title: 1 },
    { id: 3, title: 1 },
    {
      id: 4,
      title: '子网',
      ary: [
        {
          id: 41,
          title: 'jjjjj',
          ary: [
            { id: 411, title: 'cccc' },
            { id: 412, title: 'cccc' },
          ],
        },
        {
          id: 42,
          title: 'xxxxx',
          ary: [
            { id: 421, title: 'cccc' },
            { id: 422, title: 'cccc' },
          ],
        },
      ],
    },
  ];
  return (
    <div className="box">
      {data.map((item) => (
        <>
          <div className="node" key={item.id}>
            <div className="node-icon">MM</div>
            <div className="node-txt">hahahhha</div>
          </div>
          {item.ary?.map((subItem) => (
            <div className="sub-node" key={subItem.id}>
              <div className="sub-node-icon">MM</div>
              <div className="sub-node-txt">xxxxxxx</div>
            </div>
          ))}
        </>
      ))}
    </div>
  );
};

export default Topology;
