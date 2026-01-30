import React from "react";
import { Modal, View } from "react-native";

type Props = {
  isVisible: boolean;
  toggleVisible: () => void;
} & React.PropsWithChildren<unknown>;

const CustomModal: React.FC<Props> = ({
  isVisible,
  toggleVisible,
  children,
}) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={toggleVisible}
    >
      <View className="flex-1 items-center justify-center backdrop-blur-sm">
        <View className="w-72 p-5 bg-white border border-gray-400 rounded-lg items-center">
          {children}
        </View>
      </View>
    </Modal>
  );
};

export default CustomModal;
