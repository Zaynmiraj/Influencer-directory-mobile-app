import { useAuth } from "@/context/AuthContext";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Settings } from "lucide-react-native";
import React from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

// Mock Data
const dashboardData = {
  influencers: 2000,
  followers: 3000000,
  engagementRate: 12.4,
  revenue: 4000,
};

const chartData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May"],
  datasets: [
    {
      data: [120, 200, 150, 300, 250],
    },
  ],
};

const Dashboard = () => {
  const { user } = useAuth();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.headerContainer}>
          <View>
            <Text style={styles.headerText}>Dashboard</Text>
            <Text style={[styles.headerText, { fontSize: 16 }]}>
              {user?.email}
            </Text>
          </View>
          <TouchableOpacity style={styles.settingsButton}>
            <Settings size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <StatCard
            title="Total Influencers"
            value={dashboardData.influencers}
            icon="person"
            color="#4CAF50"
          />
          <StatCard
            title="Total Followers"
            value={dashboardData.followers}
            icon="people"
            color="#FF9800"
          />
        </View>
        <View style={styles.statsContainer}>
          <StatCard
            title="Engagement Rate"
            value={`${dashboardData.engagementRate}%`}
            icon="bar-chart"
            color="#2196F3"
          />
          <StatCard
            title="Revenue"
            value={`$${dashboardData.revenue}`}
            icon="money"
            color="#F44336"
          />
        </View>

        {/* Chart Section */}
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Revenue Over Time</Text>
          <LineChart
            data={chartData}
            width={width - 40}
            height={220}
            chartConfig={{
              backgroundColor: "#fff",
              backgroundGradientFrom: "#fff",
              backgroundGradientTo: "#fff",
              color: (opacity = 1) => `rgba(0, 123, 255, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              style: {
                borderRadius: 16,
              },
              propsForDots: {
                r: "6",
                strokeWidth: "2",
                stroke: "#fff",
              },
            }}
            bezier
            style={styles.chart}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Stat Card Component
const StatCard = ({ title, value, icon, color }: any) => (
  <View style={[styles.statCard, { borderLeftColor: color }]}>
    <MaterialIcons
      name={icon}
      size={40}
      color={color}
      style={styles.statCardIcon}
    />
    <View style={styles.statCardText}>
      <Text style={styles.statCardTitle}>{title}</Text>
      <Text style={styles.statCardValue}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    padding: 20,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  settingsButton: {
    padding: 10,
    backgroundColor: "#2196F3",
    borderRadius: 50,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statCard: {
    width: (width - 50) / 2,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    paddingVertical: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
    flexDirection: "row",
    marginBottom: 10,
    borderLeftWidth: 5,
    overflow: "hidden",
  },
  statCardIcon: {
    marginRight: 8,
    width: "28%",
  },
  statCardText: {
    width: "70%",
    justifyContent: "center",
  },
  statCardTitle: {
    fontSize: 14,
    color: "#555",
  },
  statCardValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  chartContainer: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  chart: {
    marginVertical: 10,
    borderRadius: 16,
  },
});

export default Dashboard;
