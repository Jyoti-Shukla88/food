import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

export default function TodayScreen({ navigation }) {
  const [glasses, setGlasses] = useState(5);
  const [activeButton, setActiveButton] = useState('home');
  const steps = 936;
  const stepGoal = 2000;
  const progress = steps / stepGoal;
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#23203F" />

      {/* ------- Curved Header ------- */}
      <View style={styles.headerContainer}>
        <Svg height={210} width={width} style={styles.svgCurve}>
          <Path
            fill="#23203F"
            d={`
              M0,160
              Q${width * 0.25},140 ${width * 0.5 - 70},160
              A70,70 0 0,1 ${width * 0.5 + 70},160
              Q${width * 0.75},140 ${width},160
              L${width},0
              L0,0
              Z
            `}
          />
        </Svg>

        <View style={styles.headerOverlay}>
          <Feather name="menu" size={24} color="#fff" />
          <Text style={styles.headerTitle}>TODAY</Text>
          <View style={{ width: 24 }} /> {/* Blank for symmetry */}
        </View>

        {/* Step Ring in the circular cut-in notch */}
        <View style={[styles.ringContainer, { top: 115 }]}>
          <Svg height={120} width={120}>
            <Circle
              cx={60}
              cy={60}
              r={radius}
              stroke="#EEE"
              strokeWidth={10}
              fill="none"
            />
            <Circle
              cx={60}
              cy={60}
              r={radius}
              stroke="#FF3B30"
              strokeWidth={10}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              fill="none"
            />
          </Svg>
          <View style={styles.stepCenterOverlay}>
            <Text style={styles.stepCount}>{steps}</Text>
            <Text style={styles.stepLabel}>steps</Text>
          </View>
        </View>
      </View>

      {/* ------- Stats Row ------- */}
      <View style={styles.statsRow}>
        <View style={styles.statsItem}>
          <Text style={styles.statsValue}>21</Text>
          <Text style={styles.statsLabel}>mins</Text>
        </View>
        <View style={styles.statsItem}>
          <Text style={styles.statsValue}>623</Text>
          <Text style={styles.statsLabel}>kcal</Text>
        </View>
        <View style={styles.statsItem}>
          <Text style={styles.statsValue}>0.44</Text>
          <Text style={styles.statsLabel}>km</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* ------- Food Section ------- */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { alignItems: 'center' }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <MaterialCommunityIcons
                name="food-apple"
                size={20}
                color="#FF3B30"
                style={{ marginRight: 6 }}
              />
              <Text style={styles.sectionTitle}>FOOD</Text>
            </View>
            <TouchableOpacity style={styles.addBtn}>
              <Text style={styles.addBtnText}>ADD</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.foodNumRow}>
            <Text style={styles.foodNum}>456</Text>
            <Text style={styles.foodKcal}>kcal</Text>
          </View>
          <View style={styles.barBg}>
            <View style={[styles.barFill, { width: `${(456 / 2150) * 100}%` }]} />
          </View>
          <Text style={styles.kcalGoal}>/ 2150 kcal</Text>
        </View>

        {/* ------- Water Section ------- */}
        <View style={styles.section}>
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <MaterialCommunityIcons
                name="cup-water"
                size={20}
                color="#32A3FF"
                style={{ marginRight: 6 }}
              />
              <Text style={styles.sectionTitle}>WATER</Text>
            </View>
          </View>
          <View style={styles.waterControls}>
            <TouchableOpacity
              style={styles.waterBtn}
              onPress={() => setGlasses(Math.max(glasses - 1, 0))}
            >
              <Text style={styles.waterBtnTxt}>-</Text>
            </TouchableOpacity>
            <Text style={styles.waterNum}>{glasses}</Text>
            <Text style={styles.waterGlassLabel}>glass</Text>
            <TouchableOpacity
              style={styles.waterBtn}
              onPress={() => setGlasses(glasses + 1)}
            >
              <Text style={styles.waterBtnTxt}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* ------- Bottom Semi-Ring Nav ------- */}
      <View style={styles.semiRingNavContainer}>
        <Svg width={width} height={100} style={styles.absoluteFill}>
          <Path
            d={`M 80 100 C ${width * 0.25} 0, ${width * 0.75} 0, ${width - 80} 100`}
            stroke="#23203F"
            strokeWidth={48}
            fill="none"
            strokeLinecap="round"
          />
        </Svg>
        <View pointerEvents="box-none" style={styles.semiRingButtons}>
          <TouchableOpacity
            style={[styles.semiRingButton, { left: width * 0.18 }]}
            onPress={() => {
              setActiveButton('food');
              navigation && navigation.navigate && navigation.navigate('EatTodayStep1');
            }}
          >
            <MaterialCommunityIcons
              name="silverware"
              size={26}
              color={activeButton === 'food' ? '#FF3B30' : '#fff'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.semiRingButton, { left: width * 0.5 - 28, top: -14 }]}
            onPress={() => {
              setActiveButton('home');
              navigation && navigation.navigate && navigation.navigate('home');
            }}
          >
            <Feather
              name="home"
              size={26}
              color={activeButton === 'home' ? '#FF3B30' : '#fff'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.semiRingButton, { left: width * 0.82 - 56 }]}
            onPress={() => {
              setActiveButton('activity');
              navigation && navigation.navigate && navigation.navigate('Activities');
            }}
          >
            <MaterialCommunityIcons
              name="dumbbell"
              size={26}
              color={activeButton === 'activity' ? '#FF3B30' : '#fff'}
            />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFF' },
  scroll: { paddingBottom: 120 },

  // Header & Curve
  headerContainer: { position: 'relative', height: 210 },
  svgCurve: { position: 'absolute', top: 0, left: 0, right: 0 },
  headerOverlay: {
    position: 'absolute',
    top: 44,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    zIndex: 2,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 1,
    includeFontPadding: false,
    textTransform: 'uppercase',
  },
  ringContainer: {
    position: 'absolute',
    alignSelf: 'center',
    top: 115,
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 3,
  },
  stepCenterOverlay: {
    position: 'absolute',
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    left: 0,
    top: 0,
  },
  stepCount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#23203F',
  },
  stepLabel: {
    fontSize: 13,
    color: '#555',
    marginTop: 2,
  },

  // Stats Row under ring
  statsRow: {
    marginTop: 36,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'flex-end',
    paddingHorizontal: 10,
  },
  statsItem: { alignItems: 'center' },
  statsValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#23203F',
  },
  statsLabel: {
    fontSize: 13,
    color: '#8A8AAE',
    marginTop: 2,
  },

  // Section containers
  section: {
    marginTop: 30,
    paddingHorizontal: 26,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C2C4C',
    letterSpacing: 1,
  },
  addBtn: {
    borderWidth: 1,
    borderColor: '#E6E6EF',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 3,
    backgroundColor: '#fff',
  },
  addBtnText: {
    fontSize: 15,
    color: '#2C2C4C',
    fontWeight: '700',
  },
  foodNumRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 13,
  },
  foodNum: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#23203F',
    marginRight: 4,
  },
  foodKcal: {
    fontSize: 14,
    color: '#FF3B30',
    fontWeight: '600',
  },
  barBg: {
    height: 8,
    backgroundColor: '#E6E6EF',
    borderRadius: 4,
    width: '100%',
    marginTop: 8,
    overflow: 'hidden',
  },
  barFill: {
    height: 8,
    backgroundColor: '#FF3B30',
    borderRadius: 4,
  },
  kcalGoal: {
    marginTop: 3,
    fontSize: 13,
    color: '#8A8AAE',
    fontWeight: '500',
  },

  // Water controls
  waterControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  waterBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E6E6EF',
    backgroundColor: '#FAFAFC',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 12,
  },
  waterBtnTxt: {
    fontSize: 22,
    color: '#FF3B30',
    fontWeight: 'bold',
  },
  waterNum: {
    fontSize: 19,
    fontWeight: '700',
    color: '#23203F',
    marginRight: 3,
  },
  waterGlassLabel: {
    fontSize: 15,
    color: '#8A8AAE',
    marginRight: 4,
  },

  // Bottom nav ring
  semiRingNavContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  semiRingButtons: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  semiRingButton: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'transparent',
  },
  absoluteFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});
