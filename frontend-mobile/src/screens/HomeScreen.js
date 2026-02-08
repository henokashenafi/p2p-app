import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { W3mButton } from '@web3modal/wagmi-react-native';

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.logo}>Kryptex</Text>
                <W3mButton />
            </View>

            <ScrollView style={styles.content}>
                <Text style={styles.sectionTitle}>Active Trades</Text>

                {/* Mock Trade Cards */}
                {[1, 2, 3].map((i) => (
                    <View key={i} style={styles.card}>
                        <View style={styles.cardHeader}>
                            <View>
                                <Text style={styles.tradeType}>BUY ETH</Text>
                                <Text style={styles.amount}>0.5 ETH</Text>
                            </View>
                            <View>
                                <Text style={styles.priceLabel}>Price</Text>
                                <Text style={styles.price}>$1,500</Text>
                            </View>
                        </View>
                        <TouchableOpacity style={styles.actionButton} onPress={() => console.log('View Trade')}>
                            <Text style={styles.actionButtonText}>View Details</Text>
                        </TouchableOpacity>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A192F',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        paddingTop: 60,
        backgroundColor: '#112240',
    },
    logo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#00F5FF',
    },
    content: {
        padding: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 20,
    },
    card: {
        backgroundColor: '#112240',
        borderRadius: 12,
        padding: 20,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#233554',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    tradeType: {
        color: '#00F5FF',
        fontWeight: 'bold',
        marginBottom: 5,
    },
    amount: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    priceLabel: {
        color: '#8892b0',
        fontSize: 12,
        textAlign: 'right',
    },
    price: {
        color: '#F2C94C',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'right',
    },
    actionButton: {
        backgroundColor: '#233554',
        padding: 10,
        borderRadius: 6,
        alignItems: 'center',
    },
    actionButtonText: {
        color: '#00F5FF',
        fontWeight: 'bold',
    },
});
