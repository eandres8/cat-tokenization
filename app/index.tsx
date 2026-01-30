import { useState } from "react";
import { FlatList, Text, View } from "react-native";

import ConfirmModal from "@/src/views/components/confirm-modal";
import CustomModal from "@/src/views/components/custom-modal";
import FormCreditCardModal from "@/src/views/components/form-credit-card-modal";
import { useCatsViewModel } from "@/src/views/viewmodels";
import CatCard from "../src/views/components/cat-card";

export default function Index() {
  const {
    cats,
    isFetching,
    handleAddToFav,
    handleRequestCatList,
    modalVisible,
    setModalVisible,
  } = useCatsViewModel();
  const [showForm, setShowForm] = useState(false);

  const handlCloseModal = () => {
    setModalVisible(false);
    setShowForm(false);
  };

  if (isFetching && cats.length === 0) {
    return (
      <View className="flex flex-1 items-center justify-center bg-white">
        <Text>Cargando...</Text>
      </View>
    );
  }

  const renderFooter = () => {
    if (!isFetching) return null;

    return <Text className="w-full p-4 text-center mb-4">Cargando...</Text>;
  };

  return (
    <View className="flex flex-1 bg-white">
      <FlatList
        className="p-4"
        data={cats}
        keyExtractor={({ id }) => id}
        onEndReached={() => handleRequestCatList()}
        ListFooterComponent={renderFooter}
        renderItem={({ item }) => (
          <View className="mb-4">
            <CatCard cat={item} onPress={() => handleAddToFav(item)} />
          </View>
        )}
      />
      <CustomModal isVisible={modalVisible} toggleVisible={handlCloseModal}>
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
