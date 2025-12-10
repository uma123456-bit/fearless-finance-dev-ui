import PropTypes from "prop-types";
import MDEditor from "components/MDEditor";
import { useSharedDataContext } from "../../providers/SharedDataProvider";

export function NotesEditor({ activeStep }) {
  const { sharedData, updateNote } = useSharedDataContext();

  const handleNoteChange = (text) => {
    updateNote(`step${activeStep}`, text); // Update the note for the current step
  };

  return (
    <MDEditor
      value={sharedData.notes[`step${activeStep}`] || ""} // Bind to the current step's note
      onChange={handleNoteChange} // Update the note on change
    />
  );
}

// Define PropTypes for the component
NotesEditor.propTypes = {
  activeStep: PropTypes.number.isRequired, // activeStep must be a number and is required
};
