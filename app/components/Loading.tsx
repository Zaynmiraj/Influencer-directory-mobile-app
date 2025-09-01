import LottieView from "lottie-react-native";
import React from "react";
import { View } from "react-native";

const Loading = () => {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <LottieView
        style={{ width: 200, height: 200 }}
        source={require("../assets/loading.json")}
        autoPlay
        loop
      />
    </View>
  );
};

export default Loading;
