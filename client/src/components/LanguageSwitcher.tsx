import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { Globe, Search } from 'lucide-react';

const languages = [
  // Major Indian Languages
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', category: 'International' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', category: 'Major' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩', category: 'Major' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳', category: 'Major' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳', category: 'Major' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳', category: 'Major' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳', category: 'Major' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳', category: 'Major' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳', category: 'Major' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', flag: '🇮🇳', category: 'Major' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳', category: 'Major' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া', flag: '🇮🇳', category: 'Major' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇮🇳', category: 'Major' },
  
  // Constitutional Languages
  { code: 'sa', name: 'Sanskrit', nativeName: 'संस्कृतम्', flag: '🇮🇳', category: 'Constitutional' },
  { code: 'sd', name: 'Sindhi', nativeName: 'سنڌي', flag: '🇮🇳', category: 'Constitutional' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली', flag: '🇳🇵', category: 'Constitutional' },
  { code: 'kok', name: 'Konkani', nativeName: 'कोंकणी', flag: '🇮🇳', category: 'Constitutional' },
  { code: 'mni', name: 'Manipuri', nativeName: 'মৈতৈলোন্', flag: '🇮🇳', category: 'Constitutional' },
  { code: 'brx', name: 'Bodo', nativeName: 'बर\'', flag: '🇮🇳', category: 'Constitutional' },
  { code: 'dgo', name: 'Dogri', nativeName: 'डोगरी', flag: '🇮🇳', category: 'Constitutional' },
  { code: 'ks', name: 'Kashmiri', nativeName: 'کٲشُر', flag: '🇮🇳', category: 'Constitutional' },
  { code: 'mai', name: 'Maithili', nativeName: 'मैथिली', flag: '🇮🇳', category: 'Constitutional' },
  { code: 'sat', name: 'Santali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', flag: '🇮🇳', category: 'Constitutional' },
  
  // Regional Languages
  { code: 'raj', name: 'Rajasthani', nativeName: 'राजस्थानी', flag: '🇮🇳', category: 'Regional' },
  { code: 'bho', name: 'Bhojpuri', nativeName: 'भोजपुरी', flag: '🇮🇳', category: 'Regional' },
  { code: 'mag', name: 'Magahi', nativeName: 'मगही', flag: '🇮🇳', category: 'Regional' },
  { code: 'anp', name: 'Angika', nativeName: 'अंगिका', flag: '🇮🇳', category: 'Regional' },
  { code: 'bpy', name: 'Bajjika', nativeName: 'बज्जिका', flag: '🇮🇳', category: 'Regional' },
  { code: 'hne', name: 'Chhattisgarhi', nativeName: 'छत्तीसगढ़ी', flag: '🇮🇳', category: 'Regional' },
  { code: 'gbm', name: 'Garhwali', nativeName: 'गढ़वाली', flag: '🇮🇳', category: 'Regional' },
  { code: 'hoc', name: 'Ho', nativeName: 'Ho', flag: '🇮🇳', category: 'Regional' },
  { code: 'kha', name: 'Khasi', nativeName: 'Khasi', flag: '🇮🇳', category: 'Regional' },
  { code: 'grt', name: 'Garo', nativeName: 'गारो', flag: '🇮🇳', category: 'Regional' },
  { code: 'kru', name: 'Kurukh', nativeName: 'कुरुख', flag: '🇮🇳', category: 'Regional' },
  { code: 'lus', name: 'Mizo', nativeName: 'Mizo ṭawng', flag: '🇮🇳', category: 'Regional' },
  { code: 'nag', name: 'Nagamese', nativeName: 'Nagamese', flag: '🇮🇳', category: 'Regional' },
  { code: 'pnr', name: 'Pahari', nativeName: 'पहाड़ी', flag: '🇮🇳', category: 'Regional' },
  { code: 'tcy', name: 'Tulu', nativeName: 'ತುಳು', flag: '🇮🇳', category: 'Regional' },
  { code: 'awa', name: 'Awadhi', nativeName: 'अवधी', flag: '🇮🇳', category: 'Regional' },
  { code: 'bns', name: 'Bundeli', nativeName: 'बुंदेली', flag: '🇮🇳', category: 'Regional' },
  { code: 'mwr', name: 'Malvi', nativeName: 'मालवी', flag: '🇮🇳', category: 'Regional' },
  { code: 'noe', name: 'Nimadi', nativeName: 'निमाड़ी', flag: '🇮🇳', category: 'Regional' },
  { code: 'mjz', name: 'Majhi', nativeName: 'माझी', flag: '🇮🇳', category: 'Regional' },
  { code: 'sck', name: 'Sadri', nativeName: 'सादरी', flag: '🇮🇳', category: 'Regional' },
  { code: 'unr', name: 'Mundari', nativeName: 'मुंडारी', flag: '🇮🇳', category: 'Regional' },
  { code: 'spv', name: 'Sambalpuri', nativeName: 'ସମ୍ବଲପୁରୀ', flag: '🇮🇳', category: 'Regional' },
  { code: 'orc', name: 'Oraon', nativeName: 'ओरांव', flag: '🇮🇳', category: 'Regional' },
  { code: 'hlb', name: 'Halbi', nativeName: 'हलबी', flag: '🇮🇳', category: 'Regional' },
  { code: 'gon', name: 'Gondi', nativeName: 'गोंडी', flag: '🇮🇳', category: 'Regional' },
  { code: 'kfr', name: 'Korku', nativeName: 'कोरकू', flag: '🇮🇳', category: 'Regional' },
  { code: 'hoj', name: 'Hadoti', nativeName: 'हाड़ौती', flag: '🇮🇳', category: 'Regional' },
  { code: 'tul', name: 'Tulunadu', nativeName: 'ತುಳುನಾಡು', flag: '🇮🇳', category: 'Regional' },
  { code: 'bhb', name: 'Bhili', nativeName: 'भीली', flag: '🇮🇳', category: 'Regional' },
  { code: 'khn', name: 'Khandeshi', nativeName: 'खानदेशी', flag: '🇮🇳', category: 'Regional' },
  { code: 'xnr', name: 'Kangri', nativeName: 'कांगड़ी', flag: '🇮🇳', category: 'Regional' },
  { code: 'bfy', name: 'Bagheli', nativeName: 'बघेली', flag: '🇮🇳', category: 'Regional' },
  { code: 'mjt', name: 'Sauria Paharia', nativeName: 'सौरिया पहाड़िया', flag: '🇮🇳', category: 'Regional' },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
    console.log('Language changed to:', code); //todo: remove mock functionality
  };

  const filteredLanguages = languages.filter(lang => 
    lang.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lang.nativeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lang.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const groupedLanguages = filteredLanguages.reduce((groups, lang) => {
    const category = lang.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(lang);
    return groups;
  }, {} as Record<string, typeof languages>);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm" 
          className="gap-2"
          data-testid="button-language-switcher"
        >
          <Globe className="h-4 w-4" />
          <span className="hidden sm:inline">{currentLanguage.nativeName}</span>
          <span className="sm:hidden">{currentLanguage.flag}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 max-h-96 overflow-y-auto">
        <div className="p-2 border-b">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search languages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
              data-testid="input-language-search"
            />
          </div>
        </div>
        
        <div className="max-h-64 overflow-y-auto">
          {Object.entries(groupedLanguages).map(([category, langs]) => (
            <div key={category}>
              <DropdownMenuLabel className="text-xs text-muted-foreground px-2 py-1">
                {category} Languages ({langs.length})
              </DropdownMenuLabel>
              {langs.map((language) => (
                <DropdownMenuItem
                  key={language.code}
                  onClick={() => changeLanguage(language.code)}
                  className="gap-2 cursor-pointer px-2 py-1.5"
                  data-testid={`option-language-${language.code}`}
                >
                  <span className="text-sm">{language.flag}</span>
                  <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                    <span className="text-sm font-medium truncate">{language.nativeName}</span>
                    <span className="text-xs text-muted-foreground truncate">{language.name}</span>
                  </div>
                  {currentLanguage.code === language.code && (
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                  )}
                </DropdownMenuItem>
              ))}
              {category !== 'Regional' && <DropdownMenuSeparator />}
            </div>
          ))}
        </div>
        
        {filteredLanguages.length === 0 && (
          <div className="p-4 text-center text-sm text-muted-foreground">
            No languages found
          </div>
        )}
        
        <DropdownMenuSeparator />
        <div className="p-2 text-xs text-muted-foreground text-center">
          {languages.length} languages available
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}