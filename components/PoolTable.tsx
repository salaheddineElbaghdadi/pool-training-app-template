import { View, StyleSheet, ViewStyle, TouchableOpacity, Text } from 'react-native';
import Button from './Button';

interface BallPosition {
  x: number;
  y: number;
  color: string;
}

interface PoolTableProps {
  balls?: BallPosition[];
  style?: ViewStyle;
  onBallTap?: (ball: BallPosition) => void;
  showPockets?: boolean;
  color?: string;
}

export default function PoolTable({ balls = [], style, onBallTap, showPockets = true, color = '#2a2a2a' }: PoolTableProps) {
  const pocketSize = 12;
  const tableWidth = 300;
  const tableHeight = 160;
  const railThickness = 8;
  const pocketRadius = 8;

  const pockets: { x: number; y: number }[] = [
    { x: pocketRadius, y: pocketRadius },
    { x: tableWidth / 2, y: pocketRadius },
    { x: tableWidth - pocketRadius, y: pocketRadius },
    { x: pocketRadius, y: tableHeight - pocketRadius },
    { x: tableWidth / 2, y: tableHeight - pocketRadius },
    { x: tableWidth - pocketRadius, y: tableHeight - pocketRadius },
  ];

  const ballSize = 18;
  const ballPositions: { x: number; y: number; color: string }[] = [
    { x: 30, y: tableHeight / 2, color: '#ffdd44' },
    { x: 60, y: tableHeight / 2 - 20, color: '#ffdd44' },
    { x: 60, y: tableHeight / 2 + 20, color: '#ffdd44' },
    { x: 90, y: tableHeight / 2 - 40, color: '#ffdd44' },
    { x: 90, y: tableHeight / 2 - 20, color: '#ffdd44' },
    { x: 90, y: tableHeight / 2, color: '#ffdd44' },
    { x: 90, y: tableHeight / 2 + 20, color: '#ffdd44' },
    { x: 90, y: tableHeight / 2 + 40, color: '#ffdd44' },
    { x: 120, y: tableHeight / 2 - 60, color: '#ffdd44' },
    { x: 120, y: tableHeight / 2 - 40, color: '#ffdd44' },
    { x: 120, y: tableHeight / 2 - 20, color: '#ffdd44' },
    { x: 120, y: tableHeight / 2, color: '#ffdd44' },
    { x: 120, y: tableHeight / 2 + 20, color: '#ffdd44' },
    { x: 120, y: tableHeight / 2 + 40, color: '#ffdd44' },
    { x: 120, y: tableHeight / 2 + 60, color: '#ffdd44' },
  ];

  return (
    <View style={[styles.container, style]}>
      <View style={styles.tableWrapper}>
        <View style={[styles.table, { width: tableWidth, height: tableHeight, backgroundColor: color }]}>
          {showPockets &&
            pockets.map((pocket, index) => (
              <View
                key={index}
                style={[
                  styles.pocket,
                  {
                    width: pocketSize,
                    height: pocketSize,
                    borderRadius: pocketSize / 2,
                    left: pocket.x - pocketSize / 2,
                    top: pocket.y - pocketSize / 2,
                  },
                ]}
              />
            ))}
          {ballPositions.map((ball, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.ball,
                {
                  width: ballSize,
                  height: ballSize,
                  borderRadius: ballSize / 2,
                  left: ball.x - ballSize / 2,
                  top: ball.y - ballSize / 2,
                  backgroundColor: ball.color,
                },
              ]}
              onPress={() => onBallTap?.(ball)}
            />
          ))}
        </View>
      </View>
      <View style={styles.info}>
        <Text style={styles.infoText}>Pool Table Visualization</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  tableWrapper: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  table: {
    borderRadius: 20,
    borderWidth: 4,
    borderColor: '#3a3a3a',
    position: 'relative',
    overflow: 'hidden',
  },
  pocket: {
    position: 'absolute',
    backgroundColor: '#0a0a0a',
  },
  ball: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  info: {
    marginTop: 16,
  },
  infoText: {
    fontSize: 12,
    color: '#666666',
  },
});
