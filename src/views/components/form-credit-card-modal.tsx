import React from "react";

import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { useCardFormViewModel } from "../viewmodels";

type Props = {
  onClose: () => void;
};

const FormCreditCardModal: React.FC<Props> = ({ onClose }) => {
  const vm = useCardFormViewModel();

  const handleConfirm = async () => {
    const result = await vm.submit();

    if (result.type === "ok") {
      onClose();
    }
  };

  return (
    <View className="w-full">
      <Text className="mb-2 font-semibold text-lg text-center">
        Vincular Tarjeta
      </Text>

      <View className="gap-2 mb-4">
        <TextInput
          className="border border-gray-400 p-3"
          placeholder="Número de tarjeta"
          keyboardType="numeric"
          value={vm.number}
          onChangeText={vm.handleNumberChange}
          maxLength={19}
        />

        <View className="flex-row gap-1">
          <TextInput
            className="border border-gray-400 p-3 w-2/4"
            placeholder="MM/YY"
            value={vm.expiry}
            onChangeText={vm.setExpiry}
            maxLength={5}
          />
          <TextInput
            className="border border-gray-400 p-3 w-2/4"
            placeholder="CVV"
            keyboardType="numeric"
            secureTextEntry
            value={vm.cvv}
            onChangeText={vm.setCvv}
            maxLength={3}
          />
        </View>

        {vm.error && <Text className="text-red-600">{vm.error}</Text>}
        {vm.paymentToken && (
          <Text className="text-green-600">Token: {vm.paymentToken}</Text>
        )}
      </View>

      <View className="flex-row justify-end w-full gap-4">
        <TouchableOpacity
          onPress={onClose}
          className="p-2 rounded-md items-center border border-primary"
        >
          <Text className="color-primary">Cancelar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleConfirm}
          className="p-2 rounded-md items-center bg-primary"
        >
          <Text className="color-white">Tokenizar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FormCreditCardModal;
