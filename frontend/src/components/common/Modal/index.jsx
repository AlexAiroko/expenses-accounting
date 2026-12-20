import { Overlay, ModalWindow, CloseButton } from './styles';

export const Modal = ({ onClose, children }) => {
    return (
        <Overlay onClick={onClose}>
            <ModalWindow onClick={(event) => event.stopPropagation()}>
                <CloseButton onClick={onClose}>×</CloseButton>
                {children}
            </ModalWindow>
        </Overlay>
    );
}
