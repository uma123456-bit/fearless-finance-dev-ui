import styles from "./CellRenderer.module.css";

import * as React from "react";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import Fingerprint from "@mui/icons-material/Fingerprint";
import {
  ArticleOutlined,
  AttachMoneyOutlined,
  DeleteOutline,
  EditOutlined,
  LockOpen,
  LockOutlined,
  MoneyOutlined,
  PagesOutlined,
} from "@mui/icons-material";

export const ContactCellRenderer = (params) => {
  //   const emailName = data.orgHierarchy.at(-1).toLowerCase().replace(" ", ".");
  console.log(params.value);

  return (
    <div className={styles.contactCell}>
      <Stack direction="row" spacing={2}>
        <IconButton aria-label="fingerprint">
          <AttachMoneyOutlined />
        </IconButton>
        <IconButton aria-label="fingerprint">
          <EditOutlined />
        </IconButton>
        <IconButton aria-label="fingerprint">
          <ArticleOutlined />
        </IconButton>
        <IconButton aria-label="fingerprint">
          <LockOpen />
        </IconButton>
      </Stack>
    </div>
  );
};
