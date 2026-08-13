import { useState, useEffect, filter } from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput,Pressable } from 'react-native';
import ClothingPage from './component/ClothingPage';

export default function App() {
    const [clothingData, setClothingData] = useState([])
    const [showData, setShowData] = useState(false)
    const [search, setSearch]=useState("")
    const [loading, setLoading]=useState(true)
    const [erroR, setError]= useState("")

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => response.json())
            .then(newData =>{setClothingData(newData);
          setLoading(false)})
            .catch(error => {
              setError(error);
              setLoading(false)});
    }, [])

   
    

    const filteredProducts = clothingData.filter((item) => item.title.toLowerCase().includes(search.toLocaleLowerCase()))


    const displayData = filteredProducts.map((items) => (
        <ClothingPage
            key={items.id}
            title={items.title}
            price={items.price}
            description={items.description}
            category={items.category}
            image={items.image} />
    ))
     if(loading){
      return(
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>
            Loading..
          </Text>
        </View>
      )
    }else if(erroR){
      return(
        <View style={styles.errorContainer}>
          <Text style={styles.error}>
            Failed to load products
          </Text>
        </View>
      )
    }

    return (
        <>
        <ScrollView contentContainerStyle={styles.container}>

            <Text style={styles.heading}>InStore Products</Text>

            <TextInput
            placeholder="search products"
            value={search}
            style={styles.search}
            onChangeText={setSearch}/>

           
                <Pressable onPress={() => setShowData(!showData)}
                    style={styles.button}>
                    <Text style={styles.buttonText}>
                        {showData ? "Hide" : "Display"}
                    </Text>
                </Pressable>
                {showData && (
                  <>
                  {search !== "" && filteredProducts.length === 0 && (
                    <Text style={styles.notAvailable}>
                      Product is not available
                    </Text>
                  )}
                  {displayData}
                  </> 
                )}
            
        </ScrollView>
        
        </>
    )


}
const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        padding: 20
    },    
    search: {
        width: "90%",
        height: 50,
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 10,
        paddingHorizontal: 15,
        backgroundColor: "white",
        marginBottom: 15,
    },
    error:{
      color:"red",
      fontSize:20,
      fontWeight:"bold",
      marginTop:15,
    },
    notAvailable: {
    color: "red",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15,
  },
  errorContainer:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
        marginTop:20,
        fontSize: 25,
        fontWeight: 500,
        marginBottom: 20
    },
    button: {
        backgroundColor: "#0a0351",
        padding: 12,
        paddingHorizontal: 30,
        borderRadius: 10,
        marginBottom: 20
    },
    buttonText: {
        color: "white",
        fontWeight: "bold",
    },
      loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  loadingText: {
    fontSize: 18,
    fontWeight: "bold",
  },

});
