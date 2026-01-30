import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type Props = {
  onConfirm: () => void;
  onCancel: () => void;
};

const ConfirmModal: React.FC<Props> = ({ onCancel, onConfirm }) => {
  return (
    <View className="w-full">
      <Text className="mb-2 font-semibold text-lg text-center">Espera</Text>
      <Text className="mb-4">
        Para agregar más de 3 gatos a favoritos, debes vincular tu tarjeta de
        crédito
      </Text>
      <View className="gap-4">
        <TouchableOpacity
          onPress={onConfirm}
          className="flex-1 p-2 rounded-md items-center bg-primary"
        >
          <Text className="color-white">Continuar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onCancel}
          className="flex-1 p-2 rounded-md items-center border border-primary"
        >
          <Text className="color-primary">Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ConfirmModal;
