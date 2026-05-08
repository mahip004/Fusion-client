import PropTypes from "prop-types";
import { Center, Loader } from "@mantine/core";

/**
 * Optional shared loading indicator for File Tracking views.
 */
function LoadingSpinner({ size = "lg" }) {
  return (
    <Center py="xl">
      <Loader size={size} type="dots" />
    </Center>
  );
}

LoadingSpinner.propTypes = {
  size: PropTypes.string,
};

export default LoadingSpinner;
