const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    // 1. Punto de entrada (Entry)
    // Webpack comienza a construir el grafo de dependencias aquí.
    entry: './src/index.js',

    // 2. Salida (Output)
    // Le dice a Webpack dónde emitir los bundles.
    output: {
        path: path.resolve(__dirname, 'dist'), // Carpeta de salida se llamará 'dist'
        filename: 'bundle.js', // El archivo principal se llamará bundle.js
    },

    // 3. Modos (Mode)
    // 'development' para tener hot reloading, o 'production' para optimizar.
    mode: 'development',

    // 4. Módulos y Loaders (Loaders)
    // Reglas para procesar diferentes tipos de archivos.
    module: {
        rules: [
            // Regla para archivos JavaScript/JSX (usa Babel para React)
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env', '@babel/preset-react'],
                    },
                },
            },
            // Regla para archivos CSS y SASS (para React y Bootstrap)
            // 1. Regla para CSS puro (sin sass-loader)
            {
                test: /\.css$/, // Solo archivos .css
                use: [
                    'style-loader',
                    'css-loader',
                ],
            },

            // 2. Regla para SASS/SCSS (con sass-loader)
            {
                test: /\.scss$/, // Solo archivos .scss
                use: [
                    'style-loader',
                    'css-loader',
                    'sass-loader',
                ],
            },
            // Regla para archivos de imágenes y fuentes
            {
                test: /\.(png|jpe?g|gif|svg|eot|ttf|woff|woff2)$/i,
                type: 'asset/resource',
            },
        ],
    },

    // 5. Plugins
    // Se usan para tareas que no se pueden manejar solo con loaders.
    plugins: [
        new HtmlWebpackPlugin({
            template: './index.html', // Usa el archivo base HTML
        }),
    ],

    // 6. Servidor de desarrollo (Development Server)
    // Para que React se recargue automáticamente al guardar.
    devServer: {
        static: path.join(__dirname, 'dist'),
        compress: true,
        port: 3000,
        open: true, // Abre el navegador automáticamente
        historyApiFallback: true, // Importante para React Router
    },

    // 7. Resolver (para no escribir extensiones)
    resolve: {
        extensions: ['.js', '.jsx'],
    },
};