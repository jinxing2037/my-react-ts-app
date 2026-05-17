/*
 * @Author: Jin Xing
 * @Date: 2021-12-16 23:24:49
 * @LastEditTime: 2021-12-22 23:56:22
 * @LastEditors: Jin Xing
 * @Description: 
 */
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useIntl } from 'react-intl';
import {
  Drawer, Form, Select, Input, Button, Space, message,
} from 'antd';
import { appTagClx } from '@/utils/const';
import axios from '@/interceptor';
import {
  useSysAppTags, useDataCenters, useNetworkZones, useCurrentAppId, useSystemsInfo,
  useLocation, useHistory
} from '@/hooks';
import { renderTagName } from './utils';
import './index.less';

const { TextArea } = Input;
const { Option } = Select;

const opType = {
  NEW: 1,
  EDIT: 2,
};
const orderType = {
  ESC: 1,
  VPC: 2,
  CLOUD_DISK: 3,
  SLB: 4,
};

// eslint-disable-next-line max-statements
const AddVpcDrawer = ({ visible, onClose }) => {
  const { formatMessage } = useIntl();

  const [dftTabKey, onChangeTab] = useState('1')

  const appTags = useSysAppTags();
  const location = useLocation()
  const history = useHistory()
  const dataCenters = useDataCenters();
  const networkZones = useNetworkZones();
  const [curNetworkZones, setCurNetworkZones] = useState([]);
  const curSystemId = useCurrentAppId();
  const allSys = useSystemsInfo();
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      setCurNetworkZones(networkZones);
    }
  }, [networkZones, visible]);


    // 初始化路由
    useEffect(() => {
      history.replace({
        url: location.pathname,
        search: `?tab=${dftTabKey}`,
      });
    }, [dftTabKey, history, location.pathname]);

  const fetchNetworks = (id) => axios({
    url: '/interface/v1/data-center/network-zones',
    method: 'GET',
    params: {
      dataCenterId: id,
    },
  });

  const onValueChange = (value) => {
    // eslint-disable-next-line max-statements
    setTimeout(async () => {
      try {
        let newNetworkZones = curNetworkZones;
        if (value.data_center_id) {
          const res = await fetchNetworks(value.data_center_id);
          newNetworkZones = res.data.response.data;
          setCurNetworkZones(newNetworkZones);
        }
        const values = await form.getFieldsValue(true);
        const sysName = allSys?.filter((item) => item.id === curSystemId)?.[0]?.name;
        const curDataCenter = dataCenters.filter((item) => item.id === values.data_center_id);
        const curNetworkZone = newNetworkZones.filter((item) => item.id === values.network_zone_id);
      } catch(e){
        console.log(e)
      }
    })
  }
}

