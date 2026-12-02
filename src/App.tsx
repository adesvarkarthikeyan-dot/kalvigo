/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AuthProvider } from './lib/AuthContext';
import { LanguageProvider } from './lib/LanguageContext';
import Workspace from './components/Workspace';

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Workspace />
      </LanguageProvider>
    </AuthProvider>
  );
}
