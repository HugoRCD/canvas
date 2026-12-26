import en_navigation from './en/navigation.json'
import fr_navigation from './fr/navigation.json'
import ptBR_navigation from './pt-br/navigation.json'

import en_contact from './en/contact.json'
import fr_contact from './fr/contact.json'
import ptBR_contact from './pt-br/contact.json'

import en_global from './en/global.json'
import fr_global from './fr/global.json'
import ptBR_global from './pt-br/global.json'

import en_writing from './en/writing.json'
import fr_writing from './fr/writing.json'
import ptBR_writing from './pt-br/writing.json'

import en_hacking from './en/hacking.json'
import fr_hacking from './fr/hacking.json'
import ptBR_hacking from './pt-br/hacking.json'

const messages = {
  'en': {
    navigation: en_navigation,
    contact: en_contact,
    global: en_global,
    writing: en_writing,
    hacking: en_hacking,
  },
  'fr': {
    navigation: fr_navigation,
    contact: fr_contact,
    global: fr_global,
    writing: fr_writing,
    hacking: fr_hacking,
  },
  'pt-br': {
    navigation: ptBR_navigation,
    contact: ptBR_contact,
    global: ptBR_global,
    writing: ptBR_writing,
    hacking: ptBR_hacking,
  },
}

export default messages
