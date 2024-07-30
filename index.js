/**
 * @format
 */

import {AppRegistry} from 'react-native';
import {name as appName} from './app.json';
import screens from './src/navigation/stack';
import DateInput from './src/componets/dateinput';

AppRegistry.registerComponent(appName, () => screens);
