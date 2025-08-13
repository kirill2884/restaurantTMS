import { Modal, Box } from "@mui/material";
import { ReactElement} from "react";

type Props = {
  component: ReactElement;
  open: boolean;
  onCloseFn: () => void;
  title?:string,
  describedby?:string
};

const ModalWindow: React.FC<Props> = ({ component, open, onCloseFn, title, describedby}) => {
  return (
    <Box>
      <Modal open={open} onClose={onCloseFn} aria-labelledby = {title ? title : "modal-title"} aria-describedby= {describedby ? describedby : "modal-description"}>
        {component}
      </Modal>
    </Box>
  );
};

export default ModalWindow;