/*
 * @Author: Jin Xing
 * @Date: 2021-03-03 23:19:28
 * @LastEditTime: 2021-03-03 23:30:25
 * @LastEditors: Jin Xing
 * @Description:
 */
// declare const t: any;
// declare var window: Window &
//   typeof globalThis & {
//     t: any;
//   };

// export interface CustomWindow extends Window {
//   customAttribute: any;
// }

// declare var window: CustomWindow;

declare global {
  interface Window {
    myCustomFn: () => void;
  }
}
