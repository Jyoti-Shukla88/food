import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';

const { width } = Dimensions.get('window');

export default function WalkingScreen() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  const formatTime = (sec) => {
    const hrs = String(Math.floor(sec / 3600)).padStart(2, '0');
    const mins = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const secs = String(sec % 60).padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
  };

  const startTimer = () => {
    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
  };

  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const resetTimer = () => {
    pauseTimer();
    setSeconds(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Curved Header */}
      <View style={styles.headerContainer}>
        <Svg height={400} width={width} style={styles.svgCurve}>
          <Path
            fill="#23203F"
            d={`M0,350 Q${width / 2},200 ${width},350 L${width},0 L0,0 Z`}
          />
        </Svg>

        <View style={styles.headerContent}>
          <MaterialCommunityIcons name="walk" size={64} color="#fff" />
          <Text style={styles.headerText}>WALKING</Text>
         
        </View>
      </View>

      {/* Timer */}
      <View style={styles.timerContainer}>
        <Text style={styles.timer}>{formatTime(seconds)}</Text>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity
          onPress={startTimer}
          style={[styles.controlButton, { backgroundColor: '#ff3b30' }]}
        >
          <MaterialCommunityIcons name="play" size={28} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={pauseTimer} style={styles.controlButton}>
          <MaterialCommunityIcons name="pause" size={28} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={resetTimer} style={styles.controlButton}>
          <MaterialCommunityIcons name="refresh" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Hollow Semi-Ring Bottom Nav */}
      <View style={styles.semiRingNavContainer}>
        <Svg width={width} height={100} style={styles.absoluteFill}>
          <Path
            d={`
              M 80 100
              C ${width * 0.25} 0, ${width * 0.75} 0, ${width - 80} 100
            `}
            stroke="#23203F"
            strokeWidth={50}
            fill="none"
            strokeLinecap="round"
          />
        </Svg>

        <View pointerEvents="box-none" style={styles.semiRingButtons}>
          <TouchableOpacity style={[styles.semiRingButton, { left: width * 0.18 }]}>
            <MaterialCommunityIcons name="food" size={28} color="#ff3b30" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.semiRingButton, { left: width * 0.5 - 28, top: -14 }]}
          >
            <Feather name="home" size={28} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.semiRingButton, { left: width * 0.82 - 56 }]}>
            <MaterialCommunityIcons name="run" size={28} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  headerContainer: { position: 'relative', height: 400 },
  svgCurve: { position: 'absolute', top: 0 },
  headerContent: {
  position: 'absolute',
  top: 100,
  left: 0,
  right: 0,
  alignItems: 'center',
  justifyContent: 'center',
  },
  headerText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 8,
  },

  timerContainer: {
    marginTop: 60,
    alignItems: 'center',
  },
  timer: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#23203F',
  },

  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: width * 0.7,
    marginTop: 40,
    alignSelf: 'center',
  },
  controlButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#23203F',
    justifyContent: 'center',
    alignItems: 'center',
  },

  semiRingNavContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 100,
    zIndex: 10,
    backgroundColor: 'transparent',
  },
  semiRingButtons: {
    position: 'absolute',
    bottom: 10,
    width: width,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    height: 80,
    zIndex: 12,
  },
  
  semiRingButton: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.17,
    shadowRadius: 4,
  },
  absoluteFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});
