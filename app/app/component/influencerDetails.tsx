import Loading from "@/components/Loading";
import { Api, useAuth } from "@/context/AuthContext";
import { router, useLocalSearchParams } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Button, Dialog, Portal, TextInput } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

const InfluencerDetails = () => {
  const { token, user } = useAuth();
  const { id } = useLocalSearchParams();
  const [influencer, setInfluencer] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [name, setName] = useState("");
  const [platform, setPlatform] = useState("");
  const [followers, setFollowers] = useState("");
  const [engagementRate, setEngagementRate] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchInfluencerDetails();
  }, []);

  const fetchInfluencerDetails = async () => {
    setLoading(true);
    try {
      const response = await Api.get(`/influencer/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const influencerData = response.data;

      setInfluencer(influencerData);
      setName(influencerData.name);
      setPlatform(influencerData.platform);
      setFollowers(influencerData.followers);
      setEngagementRate(influencerData.engagementRate);
    } catch (error) {
      console.error("Error fetching influencer details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!name || !platform || !followers || !engagementRate) {
      Toast.show({
        type: "error",
        text1: "Please fill in all fields",
      });
      return;
    }
    setLoading(true);
    try {
      await Api.patch(
        `/influencer/${id}`,
        {
          name,
          platform,
          followers,
          engagementRate,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      Toast.show({
        type: "success",
        text1: "Influencer updated successfully!",
      });
      router.back(); // Go back to the previous screen
    } catch (error) {
      console.error("Error updating influencer:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await Api.delete(`/influencer/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      Toast.show({
        type: "success",
        text1: "Influencer deleted successfully!",
      });
      router.back(); // Go back to the previous screen
    } catch (error) {
      console.error("Error deleting influencer:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={35} color="#000000" />
          </TouchableOpacity>
          <Text style={styles.heading}>Influencers</Text>
        </View>

        <View>
          {/* Influencer Details */}
          <TextInput
            editable={user?.role === "admin"}
            label="Name"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />
          <TextInput
            label="Platform"
            value={platform}
            onChangeText={setPlatform}
            editable={user?.role === "admin"}
            style={styles.input}
          />
          <TextInput
            label="Followers"
            value={String(followers)}
            onChangeText={setFollowers}
            keyboardType="numeric"
            editable={user?.role === "admin"}
            style={styles.input}
          />
          <TextInput
            editable={user?.role === "admin"}
            label="Engagement Rate"
            value={engagementRate}
            onChangeText={setEngagementRate}
            style={styles.input}
          />

          {user?.role === "admin" ? (
            <View style={styles.buttonContainer}>
              <Button
                mode="contained"
                onPress={handleUpdate}
                style={styles.updateButton}
              >
                Update
              </Button>
              <Button
                mode="outlined"
                onPress={() => setIsModalVisible(true)}
                style={styles.deleteButton}
              >
                Delete
              </Button>
            </View>
          ) : (
            <View style={styles.buttonContainer}>
              <Button
                mode="contained"
                onPress={() => router.back()}
                style={styles.updateButton}
              >
                Go Back
              </Button>
            </View>
          )}
        </View>

        {/* Confirmation Modal */}
        <Portal>
          <Dialog
            visible={isModalVisible}
            onDismiss={() => setIsModalVisible(false)}
          >
            <Dialog.Title>Confirm Deletion</Dialog.Title>
            <Dialog.Content>
              <Text>Are you sure you want to delete this influencer?</Text>
            </Dialog.Content>
            <Dialog.Actions>
              <Button onPress={() => setIsModalVisible(false)}>Cancel</Button>
              <Button onPress={handleDelete}>Delete</Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f7f7f7",
  },
  header: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    justifyContent: "space-between",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  input: {
    marginBottom: 20,
    backgroundColor: "#fff",
    borderRadius: 5,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  updateButton: {
    flex: 1,
    marginRight: 10,
  },
  deleteButton: {
    flex: 1,
  },
  loadingText: {
    textAlign: "center",
    fontSize: 18,
    color: "#555",
  },
});

export default InfluencerDetails;
