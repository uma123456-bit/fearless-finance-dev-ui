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
import React from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// draft-js
import { EditorState, ContentState, convertFromHTML } from "draft-js";
import { Editor } from "react-draft-wysiwyg";
import { convertToHTML } from "draft-convert";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";

// Custom styles for the MDEditor
import MDEditorRoot from "components/MDEditor/MDEditorRoot";

// Material Dashboard 2 PRO React context
import { useMaterialUIController } from "context";

function MDEditor({ value, onChange }) {
  const [controller] = useMaterialUIController();
  const { darkMode } = controller;

  // Initialize editorState with default HTML content
  const [editorState, setEditorState] = React.useState(() => {
    if (value) {
      // If the initial value is plain text, create content state from it.
      const contentState = ContentState.createFromText(value);
      return EditorState.createWithContent(contentState);
    }
    return EditorState.createEmpty();
  });

  const handleEditorStateChange = (newEditorState) => {
    setEditorState(newEditorState);
    if (onChange) {
      // Get the plain text content from the editor state.
      const text = newEditorState.getCurrentContent().getPlainText("\n");
      onChange(text);
    }
  };

  return (
    <MDEditorRoot ownerState={{ darkMode }}>
      <Editor
        wrapperStyle={{ border: "none" }}
        editorStyle={{ minHeight: 300 }}
        editorState={editorState}
        onEditorStateChange={handleEditorStateChange}
      />
    </MDEditorRoot>
  );
}

// Setting default values for the props of MDEditor
MDEditor.defaultProps = {
  value: "",
  onChange: () => {},
};

// Typechecking props for the MDEditor
MDEditor.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func,
};

export default MDEditor;
