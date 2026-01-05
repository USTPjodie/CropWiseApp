import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Sprout,
  MapPin,
  Users,
  Settings,
  Activity,
  RefreshCw,
  Download,
  LogOut,
  BarChart3,
  TrendingUp,
  Eye,
  Edit,
  Plus,
} from 'lucide-react-native';
import { LineChart, PieChart } from 'react-native-chart-kit';
// @ts-ignore - Chart library types issue
const ChartLineComponent = LineChart as any;
const ChartPieComponent = PieChart as any;
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';

type AdminScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Admin'>;

interface Props {
  navigation: AdminScreenNavigationProp;
}

const AdminScreen: React.FC<Props> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = () => {
    navigation.navigate('Login');
  };

  const screenWidth = Dimensions.get('window').width;
  const chartWidth = screenWidth - 80;

  const lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        data: [68, 78, 95, 70, 80, 92],
        color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
        strokeWidth: 3,
      },
      {
        data: [61, 36, 33, 63, 38, 35],
        color: (opacity = 1) => `rgba(255, 193, 7, ${opacity})`,
        strokeWidth: 3,
      },
      {
        data: [34, 39, 48, 36, 41, 50],
        color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
        strokeWidth: 3,
      },
    ],
    legend: ['Nitrogen', 'Phosphorus', 'Potassium'],
  };

  const pieChartData = [
    {
      name: 'Clay-loam',
      population: 3,
      color: '#84c059',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
    {
      name: 'Sandy-loam',
      population: 2,
      color: '#f59e0b',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
  ];

  const farmers = [
    {
      name: 'Juan Carlos Santos',
      phone: '+63 917 123 4567',
      farms: 2,
      language: 'EN',
    },
    {
      name: 'Maria Luz Villanueva',
      phone: '+63 928 765 4321',
      farms: 1,
      language: 'EN',
    },
  ];

  const cropRules = [
    { current: 'Rice', recommended: 'Beans', reason: 'Nitrogen fixation', confidence: 73 },
    { current: 'Tomatoes', recommended: 'Spinach', reason: 'Pest cycle break', confidence: 86 },
    { current: 'Corn', recommended: 'Beans', reason: 'Companion planting', confidence: 87 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Fixed Header */}
      <View style={styles.headerContainer}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.iconContainer}>
              <Sprout size={40} color="#ffffff" />
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={styles.title}>CropWise Admin</Text>
              <Text style={styles.subtitle} numberOfLines={1}>Welcome back, Dr. Ricardo Aguilar</Text>
            </View>
          </View>
          <View style={styles.headerButtons}>
            <TouchableOpacity style={styles.headerButton}>
              <RefreshCw size={16} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerButton}>
              <Download size={16} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerButton} onPress={handleLogout}>
              <LogOut size={16} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Stats Cards */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={styles.statContent}>
              <Text style={styles.statValue}>5</Text>
              <Text style={styles.statLabel}>Total Farms</Text>
            </View>
            <MapPin size={24} color="#84c059" />
          </View>
          <View style={styles.statCard}>
            <View style={styles.statContent}>
              <Text style={styles.statValue}>2</Text>
              <Text style={styles.statLabel}>Active Farmers</Text>
            </View>
            <Users size={24} color="#84c059" />
          </View>
          <View style={styles.statCard}>
            <View style={styles.statContent}>
              <Text style={styles.statValue}>4</Text>
              <Text style={styles.statLabel}>Crop Rules</Text>
            </View>
            <Settings size={24} color="#84c059" />
          </View>
          <View style={styles.statCard}>
            <View style={styles.statContent}>
              <Text style={styles.statValue}>80%</Text>
              <Text style={styles.statLabel}>Avg Soil Health</Text>
            </View>
            <Activity size={24} color="#84c059" />
          </View>
        </View>

        {/* Navigation Tabs */}
        <View style={styles.tabsContainer}>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.tabsScroll}>
            {['overview', 'farms', 'farmers', 'rules'].map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, activeTab === tab && styles.tabActive]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <View style={styles.tabContent}>
            {/* Soil Health Chart */}
            <View style={styles.chartCard}>
              <View style={styles.chartHeader}>
                <TrendingUp size={24} color="#84c059" />
                <Text style={styles.chartTitle}>Soil Health Trends</Text>
              </View>
              <Text style={styles.chartSubtitle}>
                Historical nutrient levels across all farms
              </Text>
              <ChartLineComponent
                data={lineChartData}
                width={chartWidth}
                height={220}
                chartConfig={{
                  backgroundColor: '#ffffff',
                  backgroundGradientFrom: '#ffffff',
                  backgroundGradientTo: '#ffffff',
                  decimalPlaces: 0,
                  color: (opacity = 1) => `rgba(132, 192, 89, ${opacity})`,
                  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                  style: {
                    borderRadius: 16,
                  },
                  propsForDots: {
                    r: '4',
                    strokeWidth: '2',
                    stroke: '#ffffff',
                  },
                }}
                bezier
                style={styles.chart}
                withDots={true}
                withShadow={false}
                withInnerLines={false}
                withOuterLines={false}
              />
            </View>

            {/* Pie Chart */}
            <View style={styles.chartCard}>
              <View style={styles.chartHeader}>
                <BarChart3 size={24} color="#84c059" />
                <Text style={styles.chartTitle}>Farm Soil Distribution</Text>
              </View>
              <Text style={styles.chartSubtitle}>Distribution of farms by soil type</Text>
              <ChartPieComponent
                data={pieChartData}
                width={chartWidth}
                height={200}
                chartConfig={{
                  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                }}
                accessor="population"
                backgroundColor="transparent"
                paddingLeft={15}
                absolute={true}
              />
            </View>

            {/* Weather Overview */}
            <View style={styles.weatherCard}>
              <Text style={styles.weatherTitle}>Weather Conditions</Text>
              <View style={styles.weatherGrid}>
                {['Today', 'Tomorrow', 'Wednesday'].map((day, index) => (
                  <View key={day} style={styles.weatherItem}>
                    <Text style={styles.weatherEmoji}>
                      {index === 0 ? '☀️' : index === 1 ? '🌧️' : '⛅'}
                    </Text>
                    <Text style={styles.weatherDay}>{day}</Text>
                    <Text style={styles.weatherTemp}>
                      {index === 0 ? '26°C' : index === 1 ? '31°C' : '31°C'}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {activeTab === 'farms' && (
          <View style={styles.tabContent}>
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Farm Management</Text>
                <TouchableOpacity style={styles.addButton}>
                  <Plus size={16} color="#ffffff" />
                  <Text style={styles.addButtonText}>Add Farm</Text>
                </TouchableOpacity>
              </View>
              {[1, 2, 3].map((farm) => (
                <View key={farm} style={styles.farmCard}>
                  <View style={styles.farmHeader}>
                    <Text style={styles.farmName}>Green Valley Farm</Text>
                    <View style={styles.farmActions}>
                      <TouchableOpacity style={styles.actionIcon}>
                        <Eye size={16} color="#84c059" />
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.actionIcon}>
                        <Edit size={16} color="#84c059" />
                      </TouchableOpacity>
                    </View>
                  </View>
                  <Text style={styles.farmLocation}>8.4542, 124.6319</Text>
                  <Text style={styles.farmSoil}>Soil Type: Clay-loam</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeTab === 'farmers' && (
          <View style={styles.tabContent}>
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Farmer Management</Text>
                <TouchableOpacity style={styles.addButton}>
                  <Plus size={16} color="#ffffff" />
                  <Text style={styles.addButtonText}>Add Farmer</Text>
                </TouchableOpacity>
              </View>
              {farmers.map((farmer, index) => (
                <View key={index} style={styles.farmerCard}>
                  <View style={styles.farmerHeader}>
                    <View>
                      <Text style={styles.farmerName}>{farmer.name}</Text>
                      <Text style={styles.farmerPhone}>{farmer.phone}</Text>
                    </View>
                    <View style={styles.farmerStats}>
                      <Text style={styles.farmerFarms}>{farmer.farms}</Text>
                      <Text style={styles.farmerLabel}>farms</Text>
                    </View>
                  </View>
                  <View style={styles.farmerActions}>
                    <TouchableOpacity style={styles.actionButton}>
                      <Eye size={16} color="#84c059" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                      <Edit size={16} color="#84c059" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeTab === 'rules' && (
          <View style={styles.tabContent}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Crop Rules Engine</Text>
              <Text style={styles.sectionDescription}>
                AI-powered system for intelligent crop rotation recommendations
              </Text>
              {cropRules.map((rule, index) => (
                <View key={index} style={styles.ruleCard}>
                  <View style={styles.ruleHeader}>
                    <Text style={styles.ruleLabel}>Current: {rule.current}</Text>
                    <Text style={styles.ruleConfidence}>{rule.confidence}%</Text>
                  </View>
                  <Text style={styles.ruleRecommended}>→ {rule.recommended}</Text>
                  <Text style={styles.ruleReason}>{rule.reason}</Text>
                  <View style={styles.progressBarContainer}>
                    <View
                      style={[styles.progressBarFill, { width: `${rule.confidence}%` }]}
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 120,
    gap: 16,
  },
  headerContainer: {
    backgroundColor: '#84c059',
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTextContainer: {
    flex: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  iconContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 50,
    padding: 8,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter_700Bold',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 8,
    borderRadius: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '47%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  statContent: {
    gap: 4,
  },
  statValue: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#84c059',
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
  },
  tabsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 12,
    padding: 8,
  },
  tabsScroll: {
    flexDirection: 'row',
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
  },
  tabActive: {
    backgroundColor: '#84c059',
  },
  tabText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  tabContent: {
    gap: 16,
  },
  chartCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  chartTitle: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    color: '#000',
  },
  chartSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
    marginBottom: 16,
  },
  chart: {
    borderRadius: 16,
  },
  weatherCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  weatherTitle: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    color: '#000',
    marginBottom: 16,
  },
  weatherGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  weatherItem: {
    flex: 1,
    backgroundColor: '#f3eee6',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    gap: 4,
  },
  weatherEmoji: {
    fontSize: 32,
  },
  weatherDay: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#000',
  },
  weatherTemp: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
    color: '#000',
  },
  section: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 12,
    padding: 16,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    color: '#000',
  },
  sectionDescription: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  addButton: {
    backgroundColor: '#84c059',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#ffffff',
  },
  farmCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  farmHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  farmName: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
  },
  farmActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionIcon: {
    backgroundColor: '#ffffff',
    padding: 8,
    borderRadius: 8,
  },
  farmLocation: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
    marginBottom: 4,
  },
  farmSoil: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  farmerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    gap: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  farmerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  farmerName: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
  },
  farmerPhone: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  farmerStats: {
    alignItems: 'center',
  },
  farmerFarms: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: '#84c059',
  },
  farmerLabel: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  farmerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    backgroundColor: '#ffffff',
    padding: 8,
    borderRadius: 8,
  },
  ruleCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    gap: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  ruleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ruleLabel: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
  },
  ruleConfidence: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
    color: '#84c059',
  },
  ruleRecommended: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#84c059',
  },
  ruleReason: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#84c059',
    borderRadius: 4,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingVertical: 8,
    paddingBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    gap: 4,
  },
  navItemActive: {
    borderTopWidth: 2,
    borderTopColor: '#84c059',
  },
  navText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#9ca3af',
  },
  navTextActive: {
    color: '#84c059',
    fontFamily: 'Inter_600SemiBold',
  },
});

export default AdminScreen;
