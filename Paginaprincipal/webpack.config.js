const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {

  // 🔹 Punto de entrada
  entry: './src/index.js',

  // 🔹 Salida
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    publicPath: '/HTML_asistente/',       // MUY importante para React Router
    clean: true
  },

  // 🔹 Modo
  mode: 'development', // cambia a 'production' cuando lo pases a Java

  // 🔹 Loaders
  module: {
    rules: [

      // JSX / React
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: 'babel-loader',
      },

      // CSS
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },

      // SCSS
      {
        test: /\.scss$/,
        use: [
          'style-loader',
          'css-loader',
          {
            loader: 'sass-loader',
            options: {
              sassOptions: { quietDeps: true }
            }
          }
        ],
      },

      // Imágenes y fuentes
      {
        test: /\.(png|jpe?g|gif|svg|woff|woff2|eot|ttf)$/i,
        type: 'asset/resource',
      },

    ],
  },

  // 🔹 Resolver extensiones
  resolve: {
    extensions: ['.js', '.jsx'],
  },

  // 🔹 Plugins
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html',
    }),
  ],

  // 🔹 Dev Server
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    port: 3000,
    open: true,
    historyApiFallback: true, // 🔥 para React Router
  },
};
