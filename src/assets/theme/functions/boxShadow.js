/**
=========================================================
* Material Dashboard 2 PRO React - v2.2.1
=========================================================

* Product Page: https://www.creative-tim.com/product/material-dashboard-pro-react
* Copyright 2024 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

/**
  The boxShadow() function helps you to create a box shadow for an element
 */

// Material Dashboard 2 PRO React helper functions
import rgba from "assets/theme/functions/rgba";
import pxToRem from "assets/theme/functions/pxToRem";

function boxShadow(offset = [], radius = [], color, opacity, inset = "") {
  // offset = ["0px, 1px"],
  // radius = ["15px", "0px"],
  // color,
  // opacity = 0.48,
  // inset = ""

  // rgba(123, 123, 123, 0.05) 0px 1px 15px 0px;

  // return `0px 1px 15px 0px rgba(123, 123, 123, 0.05)`;

  const [x, y] = offset;
  const [blur, spread] = radius;

  return `${inset} ${pxToRem(0)} ${pxToRem(1)} ${pxToRem(blur)} ${pxToRem(spread)} ${rgba(
    color,
    opacity
  )}`;
}

export default boxShadow;
