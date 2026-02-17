import React from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';

const productSchema = z.object({
    title: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
    price: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
        message: 'El precio debe ser un número mayor a 0',
    }),
});

// Inferimos el tipo de datos desde el esquema
type ProductFormData = z.infer<typeof productSchema>;

export const ProductForm = () => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>(); // Hook para controlar la navegación
    // 2. Inicializamos el hook del formulario
    const { control, handleSubmit, formState: { errors }, reset } = useForm<ProductFormData>({
        resolver: zodResolver(productSchema),
        defaultValues: { title: '', price: '' }
    });

    const onSubmit = (data: ProductFormData) => {
        console.log('Producto creado:', data);
        //    reset(); // Limpiar formulario
        navigation.navigate('Home');
    };

    return (
        // 3. KeyboardAvoidingView evita que el teclado tape los inputs
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
        >
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.label}>Nombre del Producto</Text>
                <Controller
                    control={control}
                    name="title"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextInput
                            style={[styles.input, errors.title && styles.inputError]}
                            onBlur={onBlur}
                            onChangeText={onChange}
                            value={value}
                            placeholder="Ej. iPhone 15"
                        />
                    )}
                />
                {errors.title && <Text style={styles.errorText}>{errors.title.message}</Text>}

                <Text style={styles.label}>Precio</Text>
                <Controller
                    control={control}
                    name="price"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextInput
                            style={[styles.input, errors.price && styles.inputError]}
                            onBlur={onBlur}
                            onChangeText={onChange}
                            value={value}
                            placeholder="0.00"
                            keyboardType="numeric"
                        />
                    )}
                />
                {errors.price && <Text style={styles.errorText}>{errors.price.message}</Text>}

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleSubmit(onSubmit)}
                >
                    <Text style={styles.buttonText}>Guardar Producto</Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: { padding: 20 },
    label: { fontSize: 16, fontWeight: 'bold', marginBottom: 5, marginTop: 15 },
    input: {
        backgroundColor: 'white',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    inputError: { borderColor: 'red' },
    errorText: { color: 'red', fontSize: 12, marginTop: 4 },
    button: {
        backgroundColor: '#3f51b5',
        padding: 15,
        borderRadius: 8,
        marginTop: 25,
        alignItems: 'center',
    },
    buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});