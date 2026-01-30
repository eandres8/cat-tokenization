import { useState } from "react";
import { FlatList, Text, View } from "react-native";

import ConfirmModal from "@/src/views/components/confirm-modal";
import CustomModal from "@/src/views/components/custom-modal";
import FormCreditCardModal from "@/src/views/components/form-credit-card-modal";
import { useCatsViewModel } from "@/src/views/viewmodels";
import CatCard from "../src/views/components/cat-card";

export default function Index() {
  const vm = useCatsViewModel();
  const [showForm, setShowForm] = useState(false);

  const handlCloseModal = () => {
    vm.setModalVisible(false);
    setShowForm(false);
  };

  if (vm.isFetching && vm.cats.length === 0) {
    return (
      <View className="flex flex-1 items-center justify-center bg-white">
        <Text>Cargando...</Text>
      </View>
    );
  }

  const renderFooter = () => {
    if (!vm.isFetching) return null;

    return (
      <View className="w-full p-4">
        <Text className="text-center">Cargando...</Text>
      </View>
    );
  };

  return (
    <View className="flex flex-1 bg-white">
      <FlatList
        className="p-4"
        data={vm.cats}
        keyExtractor={({ id }) => id}
        onEndReached={() => vm.handleRequestCatList()}
        ListFooterComponent={renderFooter}
        renderItem={({ item }) => (
          <View className="mb-4">
            <CatCard cat={item} onPress={() => vm.handleAddToFav(item)} />
          </View>
        )}
      />
      <CustomModal isVisible={vm.modalVisible} toggleVisible={handlCloseModal}>
        {showForm ? (
          <FormCreditCardModal
            onCancel={handlCloseModal}
            onConfirm={() => setShowForm(true)}
          />
        ) : (
          <ConfirmModal
            onCancel={handlCloseModal}
            onConfirm={() => setShowForm(true)}
          />
        )}
      </CustomModal>
    </View>
  );
}
