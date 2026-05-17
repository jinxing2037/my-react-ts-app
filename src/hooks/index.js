import { useContext, useMemo } from 'react';
import { useLocation, useHistory } from 'react-router-dom';
import { MobXProviderContext, useObserver } from 'mobx-react';
import { useIntl } from 'react-intl';

// 获取 url query 参数
export const useQuery = () => {
  const { search } = useLocation();
  return new URLSearchParams(search);
};

// Form表单验证提示
export const useValidatorMessage = () => {
  const intl = useIntl();

  return {
    required: intl.formatMessage({ id: 'message.empty' }),
    whitespace: intl.formatMessage({ id: 'message.empty' }),
    types: {
      number: intl.formatMessage({ id: 'message.types.number' }),
      integer: intl.formatMessage({ id: 'message.types.integer' }),
    },
  };
};

// 获取 store 数据
export const useStore = () => useContext(MobXProviderContext);

/**
 * 获取当前用户信息
 *
 * @type {*}
 */
export const useUserInfo = () => {
  const { userStore } = useStore();
  return useObserver(() => userStore.userInfo);
};

/**
 * 获取系统信息
 *
 * @returns {*} 系统信息
 */
export const useSystemsInfo = () => {
  const { systemStore } = useStore();
  return useObserver(() => systemStore.systemsList);
};

/**
 * 设置systemId
 *
 * @returns {*} appTags
 */

export const useSetCurrentAppId = (id) => {
  const { systemStore } = useStore();
  systemStore.updateCurrentSysAppId(id);
};

/**
 * 获取systemId
 *
 * @returns {*} appTags
 */

export const useCurrentAppId = () => {
  const { systemStore } = useStore();
  return useObserver(() => systemStore.currentSysAppId);
};

/**
 * 获取sidebar-collapsed
 *
 * @returns {*} collapsed
 */
export const useSideBarCollapsed = () => {
  const { sideBarCollapsedStore } = useStore();
  return useObserver(() => sideBarCollapsedStore.collapsed);
};

/**
 * 获取appTags
 *
 * @returns {*} appTags
 */
export const useSysAppTags = () => {
  const { sysAppTagsStore } = useStore();
  return useObserver(() => sysAppTagsStore.systemAppTags);
};

export const useTabsQuery = () => {
  const history = useHistory();
  const location = useLocation();

  const query = useQuery();

  const onChangeTab = (activeKey) => {
    
    history.replace({
      pathname: location.pathname,
      search: queryString.stringify({ ...queryString.parse(location.search), tab:  activeKey}),
      // query: {
      //   ...location.query,
      //   tab: activeKey,
      // },
    });
  };

  const dftTabKey = useMemo(() => location.query?.tab, [location.query]);

  return [dftTabKey, onChangeTab];
};
