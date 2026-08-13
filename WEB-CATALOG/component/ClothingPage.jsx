import { View, Text, ScrollView, Pressable, Image, StyleSheet } from "react-native"
function ClothingPage({ title, price, description, category, image }) {

    return (
        <>

            <View style={styles.card}>
                <Image source={{ uri: image }}
                    style={styles.image}
                    resizeMode="contain" />
                <Text style={styles.title}>Title:{title}</Text>
                <Text style={styles.price}>Price:R{price}</Text>
                <Text style={styles.description}>Descriptionz:{description}</Text>
                <Text style={styles.category}>Category:{category}</Text>
            </View>
        </>
    )

}
const styles = StyleSheet.create({
    card: {
        width: "90%",
        backgroundColor: "#2a6670",
        padding: 15,
        marginVertical: 10,
        borderRadius: 15,
        elevation: 5,
    },
    image: {
        width: 200,
        height: 200,
        alignSelf: "center",
        marginBottom: 15,
    },

    title: {
        fontSize: 18,
        fontWeight: "bold",
    },

    price: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 8,
    },

    category: {
        fontStyle: "italic",
        marginTop: 5,
        color: "white",
    },

    description: {
        marginTop: 10,
        color: "#0a0351",
    },

})
export default ClothingPage