import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

type Props = {
  onCancel: () => void;
  onConfirm: () => void;
};

const FormCreditCardModal: React.FC<Props> = ({ onCancel, onConfirm }) => {
  return (
    <View className="w-full">
      <Text className="mb-2 font-semibold text-lg text-center">
        Vincular Tarjeta
      </Text>
      <View>
        <TextInput />
      </View>
      <View className="flex-row justify-end w-full gap-4">
        <TouchableOpacity
          onPress={onCancel}
          className="p-2 rounded-md items-center border border-primary"
        >
          <Text className="color-primary">Cancelar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onConfirm}
          className="p-2 rounded-md items-center bg-primary"
        >
          <Text className="color-white">Continuar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FormCreditCardModal;
