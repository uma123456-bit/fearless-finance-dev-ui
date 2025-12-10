import PropTypes from "prop-types";
import MDBox from "components/MDBox";
import { useSharedDataContext } from "../../providers/SharedDataProvider";
import MDButton from "components/MDButton";
import { GetStepContent } from "../..";

export function StepContentWrapper({ activeStep, isLastStep, handleNext, handleBack }) {
  const { sharedData } = useSharedDataContext();

  return (
    <>
      <GetStepContent stepIndex={activeStep} />
      <MDBox mt={3} width="100%" display="flex" justifyContent="space-between">
        {activeStep === 0 ? (
          <MDBox />
        ) : (
          <MDButton variant="outlined" color="dark" onClick={handleBack}>
            back
          </MDButton>
        )}
        <MDButton variant="gradient" color="dark" onClick={!isLastStep ? handleNext : undefined}>
          {isLastStep ? "send" : "next"}
        </MDButton>
      </MDBox>
    </>
  );
}

// Define PropTypes for the component
StepContentWrapper.propTypes = {
  activeStep: PropTypes.number.isRequired, // activeStep must be a number and is required
  isLastStep: PropTypes.bool.isRequired, // isLastStep must be a boolean and is required
  handleNext: PropTypes.func.isRequired, // handleNext must be a function and is required
  handleBack: PropTypes.func.isRequired, // handleBack must be a function and is required
};
