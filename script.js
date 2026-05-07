const gameData = {
    teachers: {
        'teacher1@school.am': {
            password: 'teacher123',
            name: 'Անահիտ Պետրոսյան',
            classes: ['5', '6', '7', '8', '9'],
            email: 'teacher1@school.am',
            role: 'teacher'
        },
        'teacher2@school.am': {
            password: 'teacher456',
            name: 'Գևորգ Մարտիրոսյան',
            classes: ['1', '2', '3', '4'],
            email: 'teacher2@school.am',
            role: 'teacher'
        },
        'admin@school.am': {
            password: 'admin2024',
            name: 'Գլխավոր Ադմինիստրատոր',
            classes: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
            email: 'admin@school.am',
            role: 'admin'
        },
        'davit@school.am': {
            password: '',
            name: 'Դավիթ Ուսուցիչ',
            classes: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
            email: 'davit@school.am',
            role: 'teacher'
        },
        'aren.gasparyan4@tumo.org': {
            password: 'Aren2012.',
            name: 'Արեն Գասպարյան',
            classes: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
            email: 'aren.gasparyan4@tumo.org',
            role: 'director'
        }
    },

   subjectsByGrade: {
                '1': [
                    { name: 'Մայրենի լեզու', category: 'լեզու' },
                    { name: 'Մաթեմատիկա', category: 'մաթեմատիկա' },
                    { name: 'Բնագիտություն', category: 'բնագիտություն' },
                    { name: 'Նկարչություն', category: 'արվեստ' }
                ],
                '2': [
                    { name: 'Մայրենի լեզու', category: 'լեզու' },
                    { name: 'Մաթեմատիկա', category: 'մաթեմատիկա' },
                    { name: 'Բնագիտություն', category: 'բնագիտություն' },
                    { name: 'Անգլերեն', category: 'լեզու' },
                    { name: 'Նկարչություն', category: 'արվեստ' }
                ],
                '3': [
                    { name: 'Մայրենի լեզու', category: 'լեզու' },
                    { name: 'Մաթեմատիկա', category: 'մաթեմատիկա' },
                    { name: 'Բնագիտություն', category: 'բնագիտություն' },
                    { name: 'Անգլերեն', category: 'լեզու' },
                    { name: 'Ռուսերեն', category: 'լեզու' },
                    { name: 'Ես և շրջակա աշխարհը', category: 'բնագիտություն' }
                ],
                '4': [
                    { name: 'Մայրենի լեզու', category: 'լեզու' },
                    { name: 'Մաթեմատիկա', category: 'մաթեմատիկա' },
                    { name: 'Բնագիտություն', category: 'բնագիտություն' },
                    { name: 'Անգլերեն', category: 'լեզու' },
                    { name: 'Ռուսերեն', category: 'լեզու' },
                    { name: 'Պատմություն', category: 'հասարակագիտություն' },
                    { name: 'Ես և շրջակա աշխարհը', category: 'բնագիտություն' }
                ],
                '5': [
                    { name: 'Մայրենի լեզու', category: 'լեզու' },
                    { name: 'Մաթեմատիկա', category: 'մաթեմատիկա' },
                    { name: 'Բնագիտություն', category: 'բնագիտություն' },
                    { name: 'Անգլերեն', category: 'լեզու' },
                    { name: 'Ռուսերեն', category: 'լեզու' },
                    { name: 'Պատմություն', category: 'հասարակագիտություն' },
                    { name: 'Ինֆորմատիկա', category: 'տեխնոլոգիա' },
                    { name: 'Իմ հայրենիք', category: 'հասարակագիտություն' }
                ],
                '6': [
                    { name: 'Մայրենի լեզու', category: 'լեզու' },
                    { name: 'Մաթեմատիկա', category: 'մաթեմատիկա' },
                    { name: 'Բնագիտություն', category: 'բնագիտություն' },
                    { name: 'Անգլերեն', category: 'լեզու' },
                    { name: 'Ռուսերեն', category: 'լեզու' },
                    { name: 'Պատմություն', category: 'հասարակագիտություն' }
                ],
                '7': [
                    { name: 'Մայրենի լեզու', category: 'լեզու' },
                    { name: 'Մաթեմատիկա', category: 'մաթեմատիկա' },
                    { name: 'Ֆիզիկա', category: 'գիտություն' },
                    { name: 'Քիմիա', category: 'գիտություն' },
                    { name: 'Կենսաբանություն', category: 'գիտություն' },
                    { name: 'Անգլերեն', category: 'լեզու' },
                    { name: 'Ռուսերեն', category: 'լեզու' },
                    { name: 'Պատմություն', category: 'հասարակագիտություն' },
                    { name: 'Համաշխարհային պատմություն', category: 'հասարակագիտություն' },
                    { name: 'Վանի թագավորություն', category: 'հասարակագիտություն' },
                    { name: 'Ինֆորմատիկա', category: 'տեխնոլոգիա' }
                ],
                '8': [
                    { name: 'Մայրենի լեզու', category: 'լեզու' },
                    { name: 'Մաթեմատիկա', category: 'մաթեմատիկա' },
                    { name: 'Ֆիզիկա', category: 'գիտություն' },
                    { name: 'Քիմիա', category: 'գիտություն' },
                    { name: 'Կենսաբանություն', category: 'գիտություն' },
                    { name: 'Անգլերեն', category: 'լեզու' },
                    { name: 'Ռուսերեն', category: 'լեզու' },
                    { name: 'Պատմություն', category: 'հասարակագիտություն' },
                    { name: 'Համաշխարհային պատմություն', category: 'հասարակագիտություն' },
                    { name: 'Ինֆորմատիկա', category: 'տեխնոլոգիա' }
                ],
                '9': [
                    { name: 'Մայրենի լեզու', category: 'լեզու' },
                    { name: 'Մաթեմատիկա', category: 'մաթեմատիկա' },
                    { name: 'Ֆիզիկա', category: 'գիտություն' },
                    { name: 'Քիմիա', category: 'գիտություն' },
                    { name: 'Կենսաբանություն', category: 'գիտություն' },
                    { name: 'Անգլերեն', category: 'լեզու' },
                    { name: 'Ռուսերեն', category: 'լեզու' },
                    { name: 'Պատմություն', category: 'հասարակագիտություն' },
                    { name: 'Համաշխարհային պատմություն', category: 'հասարակագիտություն' },
                    { name: 'Հայոց եկեղեցու պատմություն', category: 'հասարակագիտություն' },
                    { name: 'Հասարակագիտություն', category: 'հասարակագիտություն' },
                    { name: 'Ինֆորմատիկա', category: 'տեխնոլոգիա' }
                ]
            },
            

            subjectStyles: {
                'Մայրենի լեզու': { color: '#EF476F', icon: '📚' },
                'Մաթեմատիկա': { color: '#118AB2', icon: '📐' },
                'Բնագիտություն': { color: '#06D6A0', icon: '🌿' },
                'Անգլերեն': { color: '#FFD166', icon: '🇬🇧' },
                'Ռուսերեն': { color: '#073B4C', icon: '🇷🇺' },
                'Պատմություն': { color: '#7209B7', icon: '📜' },
                'Համաշխարհային պատմություն': { color: '#3A86FF', icon: '🌍' },
                'Ֆիզիկա': { color: '#FB5607', icon: '⚛️' },
                'Քիմիա': { color: '#8338EC', icon: '🧪' },
                'Կենսաբանություն': { color: '#3A86FF', icon: '🧬' },
                'Ինֆորմատիկա': { color: '#FF006E', icon: '💻' },
                'Նկարչություն': { color: '#FFBE0B', icon: '🎨' },
                'Ես և շրջակա աշխարհը': { color: '#06D6A0', icon: '🌍' },
                'Վանի թագավորություն': { color: '#FFBE0B', icon: '🏛️' },
                'Հայոց եկեղեցու պատմություն': { color: '#9B5DE5', icon: '⛪' },
                'Հասարակագիտություն': { color: '#4CC9F0', icon: '⚖️' },
                'Իմ հայրենիք': { color: '#C77DFF', icon: '✝️' }
            },

            questionsDatabase: {}
        };


        // ==================== 1-ԻՆ ԴԱՍԱՐԱՆ ====================
        gameData.questionsDatabase['1'] = {
            'Մայրենի լեզու': [
                { id: '1-hy-1', question: 'Ո՞ր տառն է բացակայում այբբենական շարքում: Ա, Բ, Գ, Դ, Ե, Զ, Է, ..., Թ, Ժ', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['Ը', 'Ի', 'Լ', 'Խ'], correct: 0, explanation: 'Բացակայում է "Ը" տառը', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-hy-2', question: 'Լրացրու բաց թողած տառը. դպր_ց', image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=200&fit=crop&crop=center', options: ['ո', 'ու', 'ա', 'ը'], correct: 0, explanation: 'Ճիշտ է "դպրոց"', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-hy-3', question: 'Նախադասությունը վերջանում է', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['վերջակետով', 'ստորակետով', 'հարցական նշանով', 'բացականչական նշանով'], correct: 0, explanation: 'Նախադասությունը վերջանում է վերջակետով', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-hy-4', question: 'Ո՞ր բառն է սկսվում ձայնավորով', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['տուն', 'այգի', 'մայր', 'սեղան'], correct: 1, explanation: '"այգի" բառը սկսվում է "ա" ձայնավորով', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-hy-5', question: 'Քանի՞ ձայնավոր կա "արև" բառում', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['1', '2', '3', '4'], correct: 1, explanation: '"արև" բառում կա 2 ձայնավոր', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-hy-6', question: 'Ընտրիր ճիշտ գրված բառը', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['շուն', 'շունն', 'շունը', 'շունե'], correct: 0, explanation: 'Ճիշտ է "շուն"', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-hy-7', question: 'Ո՞ր նախադասությունն է ճիշտ գրված', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['ես գնում եմ դպրոց', 'Ես գնում եմ դպրոց', 'Ես Գնում եմ դպրոց', 'ես Գնում եմ Դպրոց'], correct: 1, explanation: 'Նախադասությունը սկսվում է մեծատառով', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-hy-8', question: 'Քանի՞ տառ կա հայերենի այբուբենում', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['36', '38', '39', '40'], correct: 2, explanation: 'Հայերենի այբուբենում կա 39 տառ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-hy-9', question: 'Գտիր հականիշ բառը. մեծ', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['բարձր', 'փոքր', 'երկար', 'լայն'], correct: 1, explanation: 'Մեծ-ի հականիշն է փոքր', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-hy-10', question: 'Ընտրիր ճիշտ բառը. Նա ... է', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['խելացի', 'խելացիով', 'խելացիից', 'խելացիին'], correct: 0, explanation: 'Ճիշտ է "խելացի"', difficulty: 1, type: 'multiple_choice', points: 1 }
            ],
            'Մաթեմատիկա': [
                { id: '1-math-1', question: '5 + 3 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['6', '7', '8', '9'], correct: 2, explanation: '5 + 3 = 8', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-math-2', question: '7 + 2 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['8', '9', '10', '11'], correct: 1, explanation: '7 + 2 = 9', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-math-3', question: '10 - 4 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['5', '6', '7', '8'], correct: 1, explanation: '10 - 4 = 6', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-math-4', question: '8 - 3 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['4', '5', '6', '7'], correct: 1, explanation: '8 - 3 = 5', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-math-5', question: '4 + 4 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['6', '7', '8', '9'], correct: 2, explanation: '4 + 4 = 8', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-math-6', question: '9 + 1 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['8', '9', '10', '11'], correct: 2, explanation: '9 + 1 = 10', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-math-7', question: '6 - 2 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['3', '4', '5', '6'], correct: 1, explanation: '6 - 2 = 4', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-math-8', question: '3 + 5 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['7', '8', '9', '10'], correct: 1, explanation: '3 + 5 = 8', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-math-9', question: '2 + 2 + 2 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['4', '5', '6', '7'], correct: 2, explanation: '2 + 2 + 2 = 6', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '1-math-10', question: '5 + 5 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['8', '9', '10', '11'], correct: 2, explanation: '5 + 5 = 10', difficulty: 1, type: 'multiple_choice', points: 1 }
            ],
            'Բնագիտություն': [
                { id: '1-sci-1', question: 'Ի՞նչ գույն ունի երկինքը', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop&crop=center', options: ['կապույտ', 'կանաչ', 'դեղին', 'կարմիր'], correct: 0, explanation: 'Երկինքը կապույտ է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-sci-2', question: 'Ի՞նչ գույն ունի խոտը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կապույտ', 'կանաչ', 'դեղին', 'կարմիր'], correct: 1, explanation: 'Խոտը կանաչ է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-sci-3', question: 'Ի՞նչն է լույս տալիս ցերեկը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['լուսին', 'արև', 'աստղեր', 'ամպեր'], correct: 1, explanation: 'Արևը լույս է տալիս ցերեկը', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-sci-4', question: 'Ի՞նչն է լույս տալիս գիշերը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['արև', 'լուսին', 'ամպեր', 'ծիածան'], correct: 1, explanation: 'Լուսինը լույս է տալիս գիշերը', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-sci-5', question: 'Ե՞րբ է անձրև գալիս', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['արևոտ օր', 'ամպամած օր', 'քամոտ օր', 'ցուրտ օր'], correct: 1, explanation: 'Անձրև գալիս է ամպամած օրերին', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-sci-6', question: 'Ո՞ր կենդանին է տալիս կաթ', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['հավ', 'կով', 'շուն', 'կատու'], correct: 1, explanation: 'Կովը տալիս է կաթ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-sci-7', question: 'Ո՞ր կենդանին է ապրում ջրում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['շուն', 'կատու', 'ձուկ', 'թռչուն'], correct: 2, explanation: 'Ձուկը ապրում է ջրում', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-sci-8', question: 'Ի՞նչն է աճում ծառի վրա', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['քար', 'խնձոր', 'ավազ', 'ջուր'], correct: 1, explanation: 'Խնձորը աճում է ծառի վրա', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-sci-9', question: 'Ի՞նչն է թռչում երկնքում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['ձուկ', 'թռչուն', 'շուն', 'կատու'], correct: 1, explanation: 'Թռչունը թռչում է երկնքում', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-sci-10', question: 'Ե՞րբ է ձյուն գալիս', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['ամռանը', 'ձմռանը', 'գարնանը', 'աշնանը'], correct: 1, explanation: 'Ձյուն գալիս է ձմռանը', difficulty: 1, type: 'multiple_choice', points: 1 }
            ],
            'Նկարչություն': [
                { id: '1-art-1', question: 'Ի՞նչ գույն ենք ստանում կարմիրն ու դեղինը խառնելով', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կանաչ', 'նարնջագույն', 'մանուշակագույն', 'կապույտ'], correct: 1, explanation: 'Կարմիրն ու դեղինը խառնելով ստացվում է նարնջագույն', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-art-2', question: 'Ի՞նչ գույն ենք ստանում կապույտն ու դեղինը խառնելով', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կանաչ', 'նարնջագույն', 'մանուշակագույն', 'կարմիր'], correct: 0, explanation: 'Կապույտն ու դեղինը խառնելով ստացվում է կանաչ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-art-3', question: 'Ի՞նչ գույն ենք ստանում կարմիրն ու կապույտը խառնելով', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կանաչ', 'նարնջագույն', 'մանուշակագույն', 'դեղին'], correct: 2, explanation: 'Կարմիրն ու կապույտը խառնելով ստացվում է մանուշակագույն', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-art-4', question: 'Ո՞րն է տաք գույն', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կապույտ', 'մանուշակագույն', 'կարմիր', 'կանաչ'], correct: 2, explanation: 'Կարմիրը տաք գույն է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-art-5', question: 'Ո՞րն է սառը գույն', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կարմիր', 'դեղին', 'նարնջագույն', 'կապույտ'], correct: 3, explanation: 'Կապույտը սառը գույն է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-art-6', question: 'Ի՞նչ է պետք նկարելու համար', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['գիրք', 'մկրատ', 'վրձին', 'քանոն'], correct: 2, explanation: 'Նկարելու համար պետք է վրձին', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-art-7', question: 'Ի՞նչ գույն ունի արևը նկարներում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կապույտ', 'կանաչ', 'դեղին', 'մանուշակագույն'], correct: 2, explanation: 'Արևը սովորաբար դեղին են նկարում', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-art-8', question: 'Ի՞նչ գույն ունի խոտը նկարներում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կապույտ', 'կանաչ', 'դեղին', 'կարմիր'], correct: 1, explanation: 'Խոտը կանաչ են նկարում', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-art-9', question: 'Ինչպե՞ս են կոչվում ջրաներկով նկարելու գործիքները', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['մատիտներ', 'ֆլոմաստերներ', 'վրձիններ', 'գրիչներ'], correct: 2, explanation: 'Ջրաներկով նկարում են վրձիններով', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '1-art-10', question: 'Ո՞րն է հիմնական գույնը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['նարնջագույն', 'մանուշակագույն', 'կարմիր', 'վարդագույն'], correct: 2, explanation: 'Կարմիրը հիմնական գույն է', difficulty: 1, type: 'multiple_choice', points: 1 }
            ]
        };
        // ==================== 2-ՐԴ ԴԱՍԱՐԱՆ ====================
        gameData.questionsDatabase['2'] = {
            'Մայրենի լեզու': [
                { id: '2-hy-1', question: 'Ո՞ր տառն է միայն ձայնավոր հնչյուն նշանակում?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['բ', 'ե', 'պ', 'տ'], correct: 1, explanation: 'Ճիշտ պատասխանը "ե" է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-hy-2', question: '«Արև» բառում քանի՞ հնչյուն կա?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['3', '4', '5', '6'], correct: 0, explanation: 'Ճիշտ է "4"', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-hy-3', question: 'Գտիր գոյականը', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['գեղեցիկ', 'մեծ', 'տուն', 'բարձր'], correct: 2, explanation: 'Տունը գոյական է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-hy-4', question: 'Գտիր ածականը', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['գիրք', 'տուն', 'մեծ', 'սեղան'], correct: 2, explanation: 'Մեծը ածական է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-hy-5', question: 'Քանի՞ վանկ կա "ձուկ" բառում', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['1', '2', '3', '4'], correct: 0, explanation: 'Ձուկ բառը 1 վանկ է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-hy-6', question: 'Քանի՞ վանկ կա "գիրք" բառում', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['1', '2', '3', '4'], correct: 0, explanation: 'Գիրք բառը 1 վանկ է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-hy-7', question: 'Ընտրիր ճիշտ գրված բառը', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['ձուկ', 'ձուկկ', 'ձուկը', 'ձկուն'], correct: 0, explanation: 'Ճիշտ է "ձուկ"', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-hy-8', question: 'Գտիր հոմանիշը. գեղեցիկ', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['տգեղ', 'սիրուն', 'մեծ', 'փոքր'], correct: 1, explanation: 'Գեղեցիկ-ի հոմանիշն է սիրուն', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-hy-9', question: 'Ո՞րն է հարցական նախադասության նշանը', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['!', '.', '?', ','], correct: 2, explanation: 'Հարցական նախադասության նշանն է ?', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-hy-10', question: 'Ընտրիր ճիշտ նախադասությունը', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Դու գնում ես դպրոց', 'Դու Գնում ես դպրոց', 'դու Գնում ես դպրոց', 'դու գնում ես Դպրոց'], correct: 0, explanation: 'Նախադասությունը սկսվում է մեծատառով', difficulty: 1, type: 'multiple_choice', points: 1 }
            ],
            'Մաթեմատիկա': [
                { id: '2-math-1', question: '12 + 8 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['18', '19', '20', '21'], correct: 2, explanation: '12 + 8 = 20', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-math-2', question: '15 - 7 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['7', '8', '9', '10'], correct: 1, explanation: '15 - 7 = 8', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-math-3', question: '6 × 3 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['15', '16', '17', '18'], correct: 3, explanation: '6 × 3 = 18', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '2-math-4', question: '24 ÷ 4 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['5', '6', '7', '8'], correct: 1, explanation: '24 ÷ 4 = 6', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '2-math-5', question: '7 + 8 + 5 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['18', '19', '20', '21'], correct: 2, explanation: '7 + 8 + 5 = 20', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '2-math-6', question: '30 - 12 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['16', '17', '18', '19'], correct: 2, explanation: '30 - 12 = 18', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '2-math-7', question: '9 × 2 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['16', '17', '18', '19'], correct: 2, explanation: '9 × 2 = 18', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '2-math-8', question: '40 ÷ 5 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['6', '7', '8', '9'], correct: 2, explanation: '40 ÷ 5 = 8', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '2-math-9', question: '14 + 6 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['18', '19', '20', '21'], correct: 2, explanation: '14 + 6 = 20', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-math-10', question: '25 - 10 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['13', '14', '15', '16'], correct: 2, explanation: '25 - 10 = 15', difficulty: 1, type: 'multiple_choice', points: 1 }
            ],
            'Բնագիտություն': [
                { id: '2-sci-1', question: 'Ո՞ր կենդանին է ապրում անտառում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['արջ', 'ձուկ', 'դելֆին', 'կետ'], correct: 0, explanation: 'Արջը ապրում է անտառում', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-sci-2', question: 'Ո՞ր կենդանին է ապրում ծովում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['գայլ', 'աղվես', 'դելֆին', 'արջ'], correct: 2, explanation: 'Դելֆինը ապրում է ծովում', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-sci-3', question: 'Ի՞նչն է աճում այգում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['քար', 'ավազ', 'խնձոր', 'ապակի'], correct: 2, explanation: 'Խնձորը աճում է այգում', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-sci-4', question: 'Ե՞րբ են թռչունները չվում տաք երկրներ', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['գարնանը', 'ամռանը', 'աշնանը', 'ձմռանը'], correct: 2, explanation: 'Թռչունները չվում են աշնանը', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-sci-5', question: 'Ի՞նչն է օգնում բույսերին աճել', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['քար', 'ավազ', 'ջուր', 'ապակի'], correct: 2, explanation: 'Ջուրն օգնում է բույսերին աճել', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-sci-6', question: 'Ո՞րն է ամենամեծ մոլորակը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['Երկիր', 'Մարս', 'Յուպիտեր', 'Վեներա'], correct: 2, explanation: 'Յուպիտերն է ամենամեծ մոլորակը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '2-sci-7', question: 'Ի՞նչն է շարժվում ավելի արագ', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['հեծանիվ', 'մեքենա', 'ինքնաթիռ', 'գնացք'], correct: 2, explanation: 'Ինքնաթիռն է ամենաարագը', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-sci-8', question: 'Ի՞նչ գույն ունի ծովը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կանաչ', 'դեղին', 'կապույտ', 'կարմիր'], correct: 2, explanation: 'Ծովը կապույտ է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-sci-9', question: 'Ո՞ր կենդանին ունի երկար վիզ', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['փիղ', 'ընձուղտ', 'առյուծ', 'վագր'], correct: 1, explanation: 'Ընձուղտն ունի երկար վիզ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-sci-10', question: 'Ի՞նչն է ծագում արևելքում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['լուսին', 'աստղեր', 'արև', 'ամպեր'], correct: 2, explanation: 'Արևը ծագում է արևելքում', difficulty: 1, type: 'multiple_choice', points: 1 }
            ],
            'Անգլերեն': [
                { id: '2-eng-1', question: 'What color is the sky?', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop&crop=center', options: ['red', 'blue', 'green', 'black'], correct: 1, explanation: 'The sky is blue', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-eng-2', question: 'How many legs does a dog have?', image: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&h=200&fit=crop&crop=center', options: ['two', 'four', 'six', 'eight'], correct: 1, explanation: 'A dog has four legs', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-eng-3', question: 'Choose the correct word: I ___ a student.', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['am', 'is', 'are', 'be'], correct: 0, explanation: 'I am a student', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-eng-4', question: 'What is this? (cat)', image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400&h=200&fit=crop&crop=center', options: ['dog', 'cat', 'bird', 'fish'], correct: 1, explanation: 'This is a cat', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-eng-5', question: 'Which is a fruit?', image: 'https://images.unsplash.com/photo-1577234286642-fb512f5b6f4b?w=400&h=200&fit=crop&crop=center', options: ['apple', 'table', 'book', 'car'], correct: 0, explanation: 'Apple is a fruit', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-eng-6', question: 'What day comes after Monday?', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop&crop=center', options: ['Sunday', 'Tuesday', 'Friday', 'Saturday'], correct: 1, explanation: 'Tuesday comes after Monday', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-eng-7', question: 'He ___ football every day.', image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=200&fit=crop&crop=center', options: ['play', 'plays', 'playing', 'played'], correct: 1, explanation: 'He plays football every day', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-eng-8', question: 'Find the odd one out:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['red', 'blue', 'happy', 'yellow'], correct: 2, explanation: 'Happy is the odd one out (others are colors)', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-eng-9', question: 'How do you say "Հայաստան" in English?', image: 'https://images.unsplash.com/photo-1618497249498-9d3180c2b3d2?w=400&h=200&fit=crop&crop=center', options: ['France', 'Armenia', 'Russia', 'Georgia'], correct: 1, explanation: 'Հայաստան is Armenia in English', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-eng-10', question: 'What is the opposite of "big"?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['small', 'tall', 'long', 'fat'], correct: 0, explanation: 'Small is the opposite of big', difficulty: 1, type: 'multiple_choice', points: 1 }
            ],
            'Նկարչություն': [
                { id: '2-art-1', question: 'Ի՞նչ գույն ենք ստանում կապույտն ու կարմիրը խառնելով', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կանաչ', 'մանուշակագույն', 'նարնջագույն', 'դեղին'], correct: 1, explanation: 'Կապույտն ու կարմիրը խառնելով ստացվում է մանուշակագույն', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '2-art-2', question: 'Ի՞նչ գույն ենք ստանում դեղինն ու կապույտը խառնելով', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կանաչ', 'մանուշակագույն', 'նարնջագույն', 'կարմիր'], correct: 0, explanation: 'Դեղինն ու կապույտը խառնելով ստացվում է կանաչ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '2-art-3', question: 'Ո՞րն է առաջին գույնը ծիածանի մեջ', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կարմիր', 'նարնջագույն', 'դեղին', 'կանաչ'], correct: 0, explanation: 'Ծիածանի առաջին գույնը կարմիրն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '2-art-4', question: 'Քանի՞ գույն կա ծիածանի մեջ', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['5', '6', '7', '8'], correct: 2, explanation: 'Ծիածանի մեջ կա 7 գույն', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-art-5', question: 'Ի՞նչ է պետք նկարելու համար', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['մկրատ', 'թուղթ', 'քանոն', 'գիրք'], correct: 1, explanation: 'Նկարելու համար պետք է թուղթ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-art-6', question: 'Ի՞նչ գույն ունի արջը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['սպիտակ', 'շագանակագույն', 'սև', 'մոխրագույն'], correct: 1, explanation: 'Արջը շագանակագույն է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-art-7', question: 'Ի՞նչ գույն ունի ձյունը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կապույտ', 'սպիտակ', 'մոխրագույն', 'դեղին'], correct: 1, explanation: 'Ձյունը սպիտակ է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-art-8', question: 'Ի՞նչ գույն ունի ծառի բունը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կանաչ', 'շագանակագույն', 'դեղին', 'կարմիր'], correct: 1, explanation: 'Ծառի բունը շագանակագույն է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-art-9', question: 'Ի՞նչ գույն ունեն տերևները ամռանը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['դեղին', 'կարմիր', 'կանաչ', 'նարնջագույն'], correct: 2, explanation: 'Տերևները ամռանը կանաչ են', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '2-art-10', question: 'Ի՞նչ գույն են տերևները աշնանը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կանաչ', 'դեղին', 'կապույտ', 'մանուշակագույն'], correct: 1, explanation: 'Տերևները աշնանը դեղին են', difficulty: 1, type: 'multiple_choice', points: 1 }
            ]
        };
       
        // ==================== 3-ՐԴ ԴԱՍԱՐԱՆ ====================
        gameData.questionsDatabase['3'] = {
            'Մայրենի լեզու': [
                { id: '3-hy-1', question: 'Ո՞ր բառն է գոյական?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['գնում է', 'գեղեցիկ', 'տուն', 'արագ'], correct: 2, explanation: 'Տունը գոյական է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '3-hy-2', question: '«Գիրքը» բառում ո՞ր հոլովն է օգտագործված:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['ուղղական', 'սեռական', 'տրական', 'հայցական'], correct: 3, explanation: '«Գիրքը» հայցական հոլով է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-hy-3', question: 'Ընտրի՛ր ճիշտ հոդով բառը՝', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['տունը', 'տունն', 'տունիս', 'տունով'], correct: 0, explanation: 'Տունը (որոշակի հոդ)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-hy-4', question: '«Ես կարդում եմ» նախադասության մեջ բայն որ ժամանակի՞ է:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['անցյալ', 'ներկա', 'ապագա', 'անորոշ'], correct: 1, explanation: 'Կարդում եմ - ներկա ժամանակ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '3-hy-5', question: 'Ո՞ր բառն է հոմանիշ «շատ»-ին?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['քիչ', 'մեծ', 'առատ', 'փոքր'], correct: 2, explanation: 'Առատը «շատ»-ի հոմանիշն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-hy-6', question: '«Փոքր – մեծ» զույգը՝', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['հոմանիշներ են', 'հականիշներ են', 'նույն բառեր են', 'բարդ բառեր են'], correct: 1, explanation: 'Փոքր-մեծ հականիշներ են', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '3-hy-7', question: 'Ո՞ր հարցին է պատասխանում գոյականը հոլովված ձևով?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Ի՞նչ է անում', 'Ո՞վ է, ի՞նչ է', 'Ինչպե՞ս', 'Որտե՞ղ'], correct: 1, explanation: 'Ո՞վ է, ի՞նչ է - գոյականին հարց', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-hy-8', question: '«Կապույտ երկինք»-ը՝', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['նախադասություն է', 'բառակապակցություն է', 'միայն բառ է', 'հարց է'], correct: 1, explanation: 'Կապույտ երկինք - բառակապակցություն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-hy-9', question: 'Ո՞ր նախադասությունն է հարցական?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Արևը շողում է:', 'Դու գնո՞ւմ ես դպրոց:', 'Ես սիրում եմ գրքեր:', 'Մենք խաղում ենք:'], correct: 1, explanation: 'Դու գնո՞ւմ ես դպրոց - հարցական է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '3-hy-10', question: '«Գրում եմ» բառում բայն որ անձի՞ է (ներկա ժամանակ):', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['1-ին անձի միակ թիվ', '2-րդ անձի միակ թիվ', '3-րդ անձի հոգնակի թիվ', 'անորոշ'], correct: 0, explanation: 'Գրում եմ - 1-ին անձի միակ թիվ', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Մաթեմատիկա': [
                { id: '3-math-1', question: '568 = ? + 60 + 8', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['50', '500', '5', '5000'], correct: 1, explanation: '568 = 500 + 60 + 8', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '3-math-2', question: '350 = 300 + ? + 0', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['5', '50', '500', '5000'], correct: 1, explanation: '350 = 300 + 50 + 0', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '3-math-3', question: '345 + 423 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['758', '768', '778', '788'], correct: 1, explanation: '345 + 423 = 768', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-math-4', question: '875 - 541 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['324', '334', '344', '354'], correct: 1, explanation: '875 - 541 = 334', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-math-5', question: '437 - □ = 300. Ի՞նչ թիվ է □-ում', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['737', '137', '237', '337'], correct: 1, explanation: '437 - 137 = 300', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-math-6', question: '□ + 200 = 463. Ի՞նչ թիվ է □-ում', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['263', '663', '163', '363'], correct: 0, explanation: '263 + 200 = 463', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-math-7', question: '□ - 324 = 500. Ի՞նչ թիվ է □-ում', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['176', '724', '824', '924'], correct: 2, explanation: '824 - 324 = 500', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-math-8', question: '746 + 184 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['920', '930', '940', '950'], correct: 1, explanation: '746 + 184 = 930', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-math-9', question: '403 - 347 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['46', '56', '66', '76'], correct: 1, explanation: '403 - 347 = 56', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-math-10', question: '(580 + 48) - (430 - 57) = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['245', '255', '265', '275'], correct: 0, explanation: '628 - 373 = 255. Ճ. 255', difficulty: 3, type: 'multiple_choice', points: 1 }
            ],
            'Բնագիտություն': [
                { id: '3-sci-1', question: 'Ո՞ր մոլորակն է ամենամոտ Արեգակին', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['Երկիր', 'Մարս', 'Մերկուրի', 'Վեներա'], correct: 2, explanation: 'Մերկուրին է ամենամոտ Արեգակին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-sci-2', question: 'Ի՞նչ ֆոտոսինթեզ', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կենդանիների շնչառություն', 'բույսերի սննդի արտադրություն', 'ջրի շրջապտույտ', 'հողի ձևավորում'], correct: 1, explanation: 'Ֆոտոսինթեզը բույսերի կողմից արևի լույսի օգնությամբ սննդի արտադրությունն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-sci-3', question: 'Ո՞ր ժամանակաշրջանում ձյուն է տեղում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['գարնանը', 'ամռանը', 'ձմռանը', 'աշնանը'], correct: 2, explanation: 'Ձյուն հիմնականում տեղում է ձմռանը', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '3-sci-4', question: 'Ո՞ր կենդանու ձագն է կոչվում «մուլտ»', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['շան', 'կատվի', 'ձիու', 'ոչ մի կենդանու'], correct: 3, explanation: 'Ձիու ձագը կոչվում է «քուռակ»', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-sci-5', question: 'Ի՞նչ է օդը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['հեղուկ', 'պինդ', 'գազ', 'հեղուկ-գազ'], correct: 2, explanation: 'Օդը գազ է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '3-sci-6', question: 'Ո՞ր կողմն է Հայաստանը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['Արևմտյան Ասիա', 'Հյուսիսային Եվրոպա', 'Հարավ-Արևելյան Ասիա', 'Կենտրոնական Ամերիկա'], correct: 0, explanation: 'Հայաստանը Արևմտյան Ասիայում է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-sci-7', question: 'Ո՞ր մասն է Արեգակի', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['մոլորակ', 'աստղ', 'արբանյակ', 'գիսաստղ'], correct: 1, explanation: 'Արեգակը աստղ է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '3-sci-8', question: 'Ո՞ր հատկությունն ունի ջուրը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['հոտ ունի', 'անհամ է', 'կանաչ է', 'քաշ չունի'], correct: 1, explanation: 'Մաքուր ջուրը անհամ, անհոտ, թափանցիկ հեղուկ է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '3-sci-9', question: 'Ո՞ր վայրն են ձկները բնակվում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['հողում', 'ծառերի վրա', 'ջրում', 'օդում'], correct: 2, explanation: 'Ձկները բնակվում են ջրում', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '3-sci-10', question: 'Ո՞ր եղանակն է ամենաջերմ', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['գարուն', 'ամառ', 'աշուն', 'ձմեռ'], correct: 1, explanation: 'Ամառն է ամենաջերմ եղանակը', difficulty: 1, type: 'multiple_choice', points: 1 }
            ],
            'Անգլերեն': [
                { id: '3-eng-1', question: 'What is the plural of "child"?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['childs', 'children', 'childes', 'childrens'], correct: 1, explanation: 'The plural of child is children', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-eng-2', question: 'Choose the correct sentence in Present Continuous:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['She play football now.', 'She is playing football now.', 'She plays football now.', 'She playing football now.'], correct: 1, explanation: 'Present Continuous: She is playing football now', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-eng-3', question: 'What is the past form of "go"?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['goed', 'went', 'go', 'gone'], correct: 1, explanation: 'Past form of go is went', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-eng-4', question: 'My brother is ___ than me. (tall)', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['tall', 'taller', 'tallest', 'more tall'], correct: 1, explanation: 'Comparative: taller than me', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-eng-5', question: 'Choose the correct question: ___ you do yesterday?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['What do', 'What did', 'What does', 'Where did'], correct: 1, explanation: 'Past tense question: What did you do yesterday?', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-eng-6', question: 'This is the ___ book in the library. (interesting)', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['more interesting', 'most interesting', 'interestingest', 'interestinger'], correct: 1, explanation: 'Superlative: most interesting', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-eng-7', question: 'Find the odd one out:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['apple', 'banana', 'carrot', 'orange'], correct: 2, explanation: 'Carrot is the odd one out (others are fruits)', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '3-eng-8', question: 'He ___ his homework every day.', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['do', 'does', 'doing', 'did'], correct: 1, explanation: '3rd person singular: He does his homework', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-eng-9', question: 'What time do you usually ___ up?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['get', 'gets', 'getting', 'got'], correct: 0, explanation: 'You usually get up (base form for "you")', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '3-eng-10', question: 'Yesterday we ___ to the zoo.', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['go', 'goes', 'went', 'going'], correct: 2, explanation: 'Past tense: Yesterday we went to the zoo', difficulty: 2, type: 'multiple_choice', points: 1 }
            ]
        };

        // ==================== 4-ՐԴ ԴԱՍԱՐԱՆ ====================
        gameData.questionsDatabase['4'] = {
            'Մայրենի լեզու': [
                { id: '4-hy-1', question: 'Ո՞ր բառում կա հնչյունափոխություն?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['տուն', 'տանը', 'գիրք', 'գրքից'], correct: 1, explanation: 'Տանը բառում կա հնչյունափոխություն (տ→թ)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-hy-2', question: '«Գեղեցիկ» բառը որ խոսքի մասի՞ է?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['գոյական', 'ածական', 'բայ', 'մակբայ'], correct: 1, explanation: 'Գեղեցիկը ածական է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-hy-3', question: 'Ընտրի՛ր ճիշտ ուղղագրությունը՝', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['անձրև', 'անձրև', 'անձրև', 'անձրև'], correct: 0, explanation: 'Ճիշտ ուղղագրությունը անձրև է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-hy-4', question: '«Ես գնացի դպրոց»-ում բայն որ ժամանակի՞ է?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['ներկա', 'անցյալ հաստատական', 'ապագա', 'անորոշ'], correct: 1, explanation: 'Գնացի - անցյալ հաստատական ժամանակ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-hy-5', question: '«Արագ»-ի հոմանիշը՝', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['դանդաղ', 'շուտ', 'փոքր', 'մեծ'], correct: 1, explanation: 'Արագ-ի հոմանիշն է շուտ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-hy-6', question: '«Լավ – վատ»-ը՝', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['հոմանիշներ', 'հականիշներ', 'բարդ բառեր', 'նույն բառ'], correct: 1, explanation: 'Լավ-վատ հականիշներ են', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-hy-7', question: 'Մակբայը պատասխանում է որ հարցին?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Ո՞վ է', 'Ի՞նչ է', 'Ինչպե՞ս, ե՞րբ, որտե՞ղ', 'Ինչպիսի՞'], correct: 2, explanation: 'Մակբայը պատասխանում է ինչպես, երբ, որտեղ հարցերին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-hy-8', question: '«Կապույտ երկինքը գեղեցիկ է»-ը՝', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['բառակապակցություն', 'պարզ նախադասություն', 'բարդ նախադասություն', 'հարցական'], correct: 1, explanation: 'Կապույտ երկինքը գեղեցիկ է - պարզ նախադասություն', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-hy-9', question: 'Ո՞րն է բարդ բառ?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['տուն', 'ձյունագնդիկ', 'գիրք', 'ջուր'], correct: 1, explanation: 'Ձյունագնդիկը բարդ բառ է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-hy-10', question: '«Տանը»-ն որ հոլովի՞ է?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['ուղղական', 'սեռական', 'ներգոյական', 'տրական'], correct: 2, explanation: 'Տանը - ներգոյական հոլով է', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Մաթեմատիկա': [
                { id: '4-math-1', question: '345 + 237 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['572', '582', '592', '602'], correct: 1, explanation: '345 + 237 = 582', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-math-2', question: '856 - 429 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['427', '437', '447', '457'], correct: 0, explanation: '856 - 429 = 427', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-math-3', question: '23 × 4 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['82', '92', '102', '112'], correct: 1, explanation: '23 × 4 = 92', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-math-4', question: '144 ÷ 12 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['10', '11', '12', '13'], correct: 2, explanation: '144 ÷ 12 = 12', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-math-5', question: '567 + 389 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['946', '956', '966', '976'], correct: 1, explanation: '567 + 389 = 956', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-math-6', question: '700 - 234 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['466', '476', '486', '496'], correct: 0, explanation: '700 - 234 = 466', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-math-7', question: '15 × 12 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['160', '170', '180', '190'], correct: 2, explanation: '15 × 12 = 180', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-math-8', question: '96 ÷ 8 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['10', '11', '12', '13'], correct: 2, explanation: '96 ÷ 8 = 12', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-math-9', question: '428 + 376 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['794', '804', '814', '824'], correct: 1, explanation: '428 + 376 = 804', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-math-10', question: '555 - 278 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['267', '277', '287', '297'], correct: 1, explanation: '555 - 278 = 277', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Բնագիտություն': [
                { id: '4-sci-1', question: 'Ո՞րն է ամենամեծ մայրցամաքը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['Աֆրիկա', 'Եվրասիա', 'Հյուսիսային Ամերիկա', 'Ավստրալիա'], correct: 1, explanation: 'Եվրասիան է ամենամեծ մայրցամաքը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-sci-2', question: 'Ո՞րն է ամենաերկար գետը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['Նեղոս', 'Ամազոն', 'Վոլգա', 'Դանուբ'], correct: 1, explanation: 'Ամազոնն է ամենաերկար գետը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-sci-3', question: 'Ի՞նչ է մթնոլորտը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['Երկրի շուրջ օդային թաղանթ', 'Ջրային տարածություն', 'Ցամաքային տարածք', 'Կենդանիների բնակավայր'], correct: 0, explanation: 'Մթնոլորտը Երկրի շուրջ օդային թաղանթն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-sci-4', question: 'Ո՞ր կենդանին է ամենախոշորը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['փիղ', 'կետ', 'ընձուղտ', 'գետաձի'], correct: 1, explanation: 'Կետն է ամենախոշորը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-sci-5', question: 'Ի՞նչ է հրաբուխը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['լեռ', 'ձոր', 'գետ', 'ծով'], correct: 0, explanation: 'Հրաբուխը լեռ է, որից ժայթքում է լավա', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-sci-6', question: 'Ո՞րն է ամենախոր օվկիանոսը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['Ատլանտյան', 'Խաղաղ', 'Հնդկական', 'Հյուսիսային'], correct: 1, explanation: 'Խաղաղ օվկիանոսն է ամենախորը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-sci-7', question: 'Ի՞նչ է էկոհամակարգը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['Կենդանիների խումբ', 'Բույսերի խումբ', 'Կենդանի օրգանիզմների և նրանց միջավայրի միասնություն', 'Ջրային տարածք'], correct: 2, explanation: 'Էկոհամակարգը կենդանի օրգանիզմների և նրանց միջավայրի միասնությունն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-sci-8', question: 'Ո՞րն է ամենաբարձր լեռը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['Արագած', 'Էվերեստ', 'Մոնբլան', 'Էլբրուս'], correct: 1, explanation: 'Էվերեստն է ամենաբարձր լեռը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-sci-9', question: 'Ի՞նչ է ֆոտոսինթեզը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['բույսերի շնչառություն', 'բույսերի սննդառություն', 'բույսերի աճ', 'բույսերի բազմացում'], correct: 1, explanation: 'Ֆոտոսինթեզը բույսերի սննդառության գործընթացն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-sci-10', question: 'Ո՞րն է ամենամեծ անապատը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['Սահարա', 'Գոբի', 'Կարակում', 'Ատակամա'], correct: 0, explanation: 'Սահարան է ամենամեծ անապատը', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Անգլերեն': [
                { id: '4-eng-1', question: 'Complete with the correct modal: "You ___ play football after classes." (permission)', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['must', 'can', 'may', 'should'], correct: 2, explanation: '"May" is used for permission: You may play football after classes.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-eng-2', question: 'Choose the correct modal: "I know how to play hockey, but I ___ not play hockey." (inability)', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['may', 'must', 'can', 'should'], correct: 2, explanation: '"Cannot/can\'t" expresses inability.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-eng-3', question: 'Choose the correct modal: "You ___ clean your classroom after classes." (obligation)', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['can', 'may', 'must', 'could'], correct: 2, explanation: '"Must" expresses obligation.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-eng-4', question: 'Fill in the preposition: "Mother is busy ___ the evening."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['at', 'in', 'on', 'by'], correct: 1, explanation: 'We say "in the evening" (in the morning, in the afternoon, in the evening).', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-eng-5', question: 'Fill in the preposition: "Is there a carpet ___ the floor?"', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['in', 'at', 'on', 'by'], correct: 2, explanation: 'We say "on the floor" — on a surface.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-eng-6', question: 'Fill in "some" or "any": "I bought ___ newspapers yesterday."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['any', 'some', 'no', 'a'], correct: 1, explanation: '"Some" is used in affirmative sentences.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-eng-7', question: 'Use the verb in the correct form: "Mary (to clean) ___ her room yesterday."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['cleans', 'is cleaning', 'cleaned', 'will clean'], correct: 2, explanation: '"Yesterday" signals Past Simple: cleaned.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-eng-8', question: 'Use the verb in the correct form: "The children (to play) ___ in the garden now."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['play', 'played', 'are playing', 'will play'], correct: 2, explanation: '"Now" signals Present Continuous: are playing.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-eng-9', question: 'Put the adjective in the correct degree: "My brother is (tall) ___ than your brother."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['tall', 'taller', 'tallest', 'more tall'], correct: 1, explanation: 'Comparative of "tall" = taller (add -er).', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-eng-10', question: 'Put the adjective in the correct degree: "Summer is the (hot) ___ season."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['hot', 'hotter', 'hottest', 'most hot'], correct: 2, explanation: 'Superlative of "hot" = hottest (double t + est).', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Ռուսերեն': [
                { id: '4-rus-1', question: 'Какой сегодня день?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['понедельник', 'вторник', 'среда', 'любой'], correct: 3, explanation: 'Ցանկացած պատասխան կարող է ճիշտ լինել', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-rus-2', question: 'Который час? (3:00)', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['три часа', 'четыре часа', 'пять часов', 'шесть часов'], correct: 0, explanation: '3:00 - три часа', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-rus-3', question: 'Что ты делаешь?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Я читаю', 'Я пишу', 'Я играю', 'Все ответы верны'], correct: 3, explanation: 'Բոլոր պատասխանները ճիշտ են', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-rus-4', question: 'Где ты живешь?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Я живу в Армении', 'Я живу в России', 'Я живу в США', 'Любой ответ'], correct: 3, explanation: 'Ցանկացած պատասխան կարող է ճիշտ լինել', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-rus-5', question: 'Сколько тебе лет?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Мне девять', 'Мне десять', 'Мне одиннадцать', 'Любой ответ'], correct: 3, explanation: 'Ցանկացած տարիք կարող է ճիշտ լինել', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-rus-6', question: 'Что это? (ручка)', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['книга', 'ручка', 'карандаш', 'тетрадь'], correct: 1, explanation: 'ручка - գրիչ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-rus-7', question: 'Какой цвет? (красный)', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['синий', 'зеленый', 'красный', 'желтый'], correct: 2, explanation: 'красный - կարմիր', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-rus-8', question: 'Кто это? (кошка)', image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400&h=200&fit=crop&crop=center', options: ['собака', 'кошка', 'корова', 'лошадь'], correct: 1, explanation: 'кошка - կատու', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-rus-9', question: 'Как тебя зовут?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Меня зовут', 'Я здесь', 'Я там', 'Я дома'], correct: 0, explanation: 'Меня зовут - իմ անունն է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-rus-10', question: 'Спасибо!', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Пожалуйста', 'Не за что', 'Всегда пожалуйста', 'Все ответы верны'], correct: 3, explanation: 'Բոլոր պատասխանները ճիշտ են "խնդրեմ" իմաստով', difficulty: 1, type: 'multiple_choice', points: 1 }
            ],
            'Պատմություն': [
                { id: '4-history-1', question: 'Ե՞րբ է հիմնադրվել Երևանը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['782 թ.', '782 թ. մ.թ.ա.', '301 թ.', '1918 թ.'], correct: 1, explanation: 'Երևանը հիմնադրվել է 782 թ. մ.թ.ա.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-history-2', question: 'Ո՞վ էր Հայոց առաջին թագավորը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Տիգրան Մեծ', 'Արտաշես Ա', 'Տրդատ Գ', 'Պարույր Սկայորդի'], correct: 3, explanation: 'Պարույր Սկայորդին համարվում է Հայոց առաջին թագավորը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-history-3', question: 'Ե՞րբ է ստեղծվել հայոց այբուբենը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '405 թ.', '451 թ.', '1918 թ.'], correct: 1, explanation: 'Հայոց այբուբենը ստեղծվել է 405 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-history-4', question: 'Ո՞վ էր Մեսրոպ Մաշտոցը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['թագավոր', 'զորավար', 'գիտնական', 'հայոց գրերի ստեղծող'], correct: 3, explanation: 'Մեսրոպ Մաշտոցը հայոց գրերի ստեղծողն է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-history-5', question: 'Ո՞րն է Հայաստանի մայրաքաղաքը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Գյումրի', 'Վանաձոր', 'Երևան', 'Դիլիջան'], correct: 2, explanation: 'Հայաստանի մայրաքաղաքը Երևանն է', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-history-6', question: 'Ե՞րբ է Հայաստանը ընդունել քրիստոնեությունը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '405 թ.', '451 թ.', '1918 թ.'], correct: 0, explanation: 'Հայաստանը քրիստոնեությունն ընդունել է 301 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-history-7', question: 'Ո՞վ էր Տիգրան Մեծը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['գիտնական', 'զորավար', 'թագավոր', 'բանաստեղծ'], correct: 2, explanation: 'Տիգրան Մեծը Հայոց թագավոր էր', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-history-8', question: 'Ո՞րն է ամենամեծ լիճը Հայաստանում', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Սևան', 'Վան', 'Ուրմիա', 'Պարս'], correct: 0, explanation: 'Սևանն է ամենամեծ լիճը Հայաստանում', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-history-9', question: 'Ո՞րն է ամենաբարձր լեռը Հայաստանում', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Արագած', 'Արա', 'Արտենի', 'Գութանասար'], correct: 0, explanation: 'Արագածն է ամենաբարձր լեռը Հայաստանում', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-history-10', question: 'Ե՞րբ է հռչակվել Հայաստանի Առաջին Հանրապետությունը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['1918 թ.', '1920 թ.', '1991 թ.', '301 թ.'], correct: 0, explanation: 'Հայաստանի Առաջին Հանրապետությունը հռչակվել է 1918 թ.', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Ես և շրջակա աշխարհը': [
                { id: '4-social-1', question: 'Քանի՞ մայրցամաք կա Երկրի վրա?', image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400&h=300&fit=crop&crop=center', options: ['5', '6', '7', '8'], correct: 2, explanation: 'Երկրի վրա կա 7 մայրցամաք', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-social-2', question: 'Աշխարհի ամենամեծ օվկիանոսը ո՞րն է:', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=300&fit=crop&crop=center', options: ['Ատլանտյան', 'Հնդկական', 'Խաղաղ', 'Հյուսիսային Սառուցյալ'], correct: 2, explanation: 'Աշխարհի ամենամեծ օվկիանոսը Խաղաղն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-social-3', question: 'Ո՞ր մայրցամաքում է գտնվում Անտարկտիդա?', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=300&fit=crop&crop=center', options: ['Անտարկտիդա', 'Արգենտինա', 'Բրազիլիա', 'Չիլի'], correct: 0, explanation: 'Անտարկտիդան գտնվում է Անտարկտիդայում (հարավային բևեռում)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-social-4', question: 'Լեռները, բլուրները և հարթավայրերը վերաբերում են Երկրի ո՞ր մասին:', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=300&fit=crop&crop=center', options: ['օդային հագուստ', 'ջրային հագուստ', 'ցամաքային հագուստ', 'բուսական աշխարհ'], correct: 2, explanation: 'Լեռները, բլուրները և հարթավայրերը վերաբերում են ցամաքային հագուստին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-social-5', question: 'Ջուրը բնության մեջ անցնում է երեք վիճակով՝ հեղուկ, պինդ և...', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=300&fit=crop&crop=center', options: ['հող', 'կրակ', 'գազային (գոլորշի)', 'ալյուր'], correct: 2, explanation: 'Ջուրը անցնում է հեղուկ, պինդ և գազային (գոլորշի) վիճակներով', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-social-6', question: 'Շրջակա միջավայրի պահպանության համար ի՞նչ ենք անում մենք:', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=300&fit=crop&crop=center', options: ['աղբը գետն ենք նետում', 'ծառեր ենք տնկում', 'մեքենաներով շատ ենք վարում', 'ջուրը վատնում ենք'], correct: 1, explanation: 'Շրջակա միջավայրի պահպանության համար ծառեր ենք տնկում', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-social-7', question: 'Ո՞վ է առաջինը կատարել շուրջերկրյա ճանապարհորդություն:', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=300&fit=crop&crop=center', options: ['Քրիստափոր Կոլումբոս', 'Ֆերնան Մագելան', 'Ջեյմս Կուկ', 'Վասկո դա Գամա'], correct: 1, explanation: 'Ֆերնան Մագելանն է առաջինը կատարել շուրջերկրյա ճանապարհորդությունը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-social-8', question: 'Մշակույթը ներառում է՝', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=300&fit=crop&crop=center', options: ['միայն լեզուն', 'սովորույթներ, ավանդույթներ, արվեստ', 'միայն սնունդ', 'միայն հագուստ'], correct: 1, explanation: 'Մշակույթը ներառում է սովորույթներ, ավանդույթներ, արվեստ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '4-social-9', question: 'Փողը նախկինում օգտագործվում էր որպես...', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=300&fit=crop&crop=center', options: ['թուղթ', 'փոխանակության միջոց (օրինակ՝ կենդանիներ, հացահատիկ)', 'միայն ոսկի', 'միայն արծաթ'], correct: 1, explanation: 'Փողը նախկինում օգտագործվում էր որպես փոխանակության միջոց', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '4-social-10', question: 'Երկրի օդային հագուստը կոչվում է նաև...', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=300&fit=crop&crop=center', options: ['մթնոլորտ', 'հիդրոսֆերա', 'լիտոսֆերա', 'տերմոսֆերա'], correct: 0, explanation: 'Երկրի օդային հագուստը կոչվում է նաև մթնոլորտ', difficulty: 2, type: 'multiple_choice', points: 1 }
            ]
        };
        // ==================== 5-ՐԴ ԴԱՍԱՐԱՆ ====================
        gameData.questionsDatabase['5'] = {
            'Մայրենի լեզու': [
                { id: '5-hy-1', question: 'Ո՞ր բառում կա ձայնափոխություն (հնչյունափոխություն)?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['գիրք – գրքեր', 'տուն – տանը', 'ջուր – ջրից', 'լեռ – լեռներ'], correct: 1, explanation: 'Տուն – տանը բառում կա ձայնափոխություն (ու → ա)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-hy-2', question: '«Գեղեցիկ» բառը որ խոսքի մասի՞ է պատկանում?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['գոյական', 'ածական', 'մակբայ', 'դերանուն'], correct: 1, explanation: '«Գեղեցիկ» բառը ածական է, քանի որ նկարագրում է հատկանիշ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-hy-3', question: 'Ընտրի՛ր ճիշտ ուղղագրությունը', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['անհետաքրքիր', 'անհետաքրքիր', 'անհետաքրքիր', 'անհետաքրքիր'], correct: 0, explanation: 'Ճիշտ ուղղագրությունն է «անհետաքրքիր»', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-hy-4', question: '«Ես կգնամ դպրոց» նախադասության մեջ բայն որ ժամանակի՞ է?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['ներկա', 'անցյալ', 'ապագա', 'անորոշ'], correct: 2, explanation: '«Կգնամ» բայը ապագա ժամանակի է (կ- մասնիկով)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-hy-5', question: '«Արագ» բառի հոմանիշը (ընտրի՛ր ամենահարմարը)', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['դանդաղ', 'շուտ', 'մեծ', 'փոքր'], correct: 1, explanation: '«Արագ» բառի հոմանիշն է «շուտ»', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '5-hy-6', question: '«Բարձր – ցածր» զույգը որ տեսակի՞ է?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['հոմանիշներ', 'հականիշներ', 'բարդ բառեր', 'նույն իմաստ'], correct: 1, explanation: '«Բարձր – ցածր» հականիշներ են (հակառակ իմաստով)', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '5-hy-7', question: 'Մակբայը սովորաբար պատասխանում է որ հարցերին? (ընտրի՛ր ամենաճիշտը)', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Ո՞վ է, ի՞նչ է', 'Ինչպիսի՞', 'Ինչպե՞ս, ե՞րբ, որտե՞ղ', 'Որքա՞ն'], correct: 2, explanation: 'Մակբայը պատասխանում է «Ինչպե՞ս, ե՞րբ, որտե՞ղ» հարցերին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-hy-8', question: '«Արևը շողում է, և ծաղիկները բացվում են» — սա որ տեսակի նախադասություն է?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['պարզ', 'բարդ միացյալ', 'բարդ ենթակա', 'հարցական'], correct: 1, explanation: 'Սա բարդ միացյալ նախադասություն է (և շաղկանով)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-hy-9', question: '«Անտառային» բառը կազմված է ինչպե՞ս?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['արմատ + վերջածանց', 'առաջադիր + արմատ', 'երկու արմատ', 'առանց վերջածանցի'], correct: 0, explanation: '«Անտառային» = անտառ (արմատ) + -ային (վերջածանց)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-hy-10', question: '«Գրքի» բառը որ հոլովի՞ է?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['ուղղական', 'սեռական', 'տրական', 'բացառական'], correct: 1, explanation: '«Գրքի» բառը սեռական հոլովի է (ո՞ր, ի՞նչ հարցերին)', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Մաթեմատիկա': [
                { id: '5-math-1', question: 'Հաշվի՛ր՝ 4567 + 2893 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['7360', '7460', '7560', '7660'], correct: 1, explanation: '4567 + 2893 = 7460', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-math-2', question: '12000 – 5678 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['6222', '6322', '6422', '6522'], correct: 1, explanation: '12000 - 5678 = 6322', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-math-3', question: '48 × 25 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['1100', '1200', '1300', '1400'], correct: 1, explanation: '48 × 25 = 1200', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-math-4', question: '756 ÷ 6 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['116', '126', '136', '146'], correct: 1, explanation: '756 ÷ 6 = 126', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-math-5', question: 'Ո՞ր թիվն է 3-ի և 5-ի ընդհանուր բաժանարար?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['12', '15', '18', '20'], correct: 1, explanation: '15-ը բաժանվում է և՛ 3-ի, և՛ 5-ի', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-math-6', question: 'Գրի՛ր 0,75-ը որպես կոտորակ', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['1/2', '2/3', '3/4', '4/5'], correct: 2, explanation: '0,75 = 75/100 = 3/4', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-math-7', question: 'Համեմատի՛ր՝ 5/6 … 7/8', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['>', '<', '=', '≠'], correct: 1, explanation: '5/6 = 20/24, 7/8 = 21/24, ուստի 5/6 < 7/8', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-math-8', question: '2/5 + 3/5 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['4/5', '1', '6/5', '5/5'], correct: 1, explanation: '2/5 + 3/5 = 5/5 = 1', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-math-9', question: '7/8 – 3/8 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['3/8', '4/8', '5/8', '6/8'], correct: 1, explanation: '7/8 - 3/8 = 4/8', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-math-10', question: '4/5-ի 20-ը որքա՞ն է?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['14', '16', '18', '20'], correct: 1, explanation: '4/5 × 20 = (4 × 20) ÷ 5 = 80 ÷ 5 = 16', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Բնագիտություն': [
                { id: '5-sci-1', question: 'Բույսերի կյանքի հիմնական գործընթացը, որի շնորհիվ առաջանում է թթվածին, կոչվում է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['շնչառություն', 'լուսասինթեզ', 'աճ', 'բազմացում'], correct: 1, explanation: 'Լուսասինթեզի ընթացքում բույսերն արտադրում են թթվածին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-sci-2', question: 'Լուսասինթեզի համար անհրաժեշտ են՝', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['միայն արևի լույս և ջուր', 'ածխաթթու գազ, ջուր և արևի լույս', 'միայն ածխաթթու գազ', 'թթվածին և ջուր'], correct: 1, explanation: 'Լուսասինթեզի համար անհրաժեշտ են ածխաթթու գազ, ջուր և արևի լույս', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-sci-3', question: 'Բույսի արմատի հիմնական գործառույթը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['լույս կլանելը', 'ջուր և հանքային նյութեր կլանելը հողից', 'թթվածին արտադրելը', 'սերմեր տալը'], correct: 1, explanation: 'Արմատը հողից կլանում է ջուր և հանքային նյութեր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-sci-4', question: 'Ո՞ր օրգանն է կենդանիների մոտ կատարում արյան շրջանառության գործառույթը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['թոքեր', 'սիրտ', 'երիկամներ', 'լյարդ'], correct: 1, explanation: 'Սիրտն է կատարում արյան շրջանառության գործառույթը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-sci-5', question: 'Մարդու մարմնում ամենամեծ ներքին օրգանը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['ուղեղ', 'լյարդ', 'սիրտ', 'թոքեր'], correct: 1, explanation: 'Լյարդը մարդու մարմնի ամենամեծ ներքին օրգանն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-sci-6', question: 'Ո՞ր գազն է արտադրվում շնչառության ժամանակ (բջիջներում)', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['թթվածին', 'ազոտ', 'ջրածին', 'ածխաթթու գազ (CO₂)'], correct: 3, explanation: 'Շնչառության ժամանակ բջիջներում արտադրվում է ածխաթթու գազ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-sci-7', question: 'Երկրի մթնոլորտի հիմնական գազը (մոտ 78%)', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['թթվածին', 'ածխաթթու գազ', 'ազոտ', 'ջրածին'], correct: 2, explanation: 'Երկրի մթնոլորտի մոտ 78%-ը ազոտ է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-sci-8', question: 'Ջրի երեք հիմնական վիճակները բնության մեջ', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['հեղուկ, պինդ, գազային', 'հեղուկ, պինդ (սառույց), գազային (գոլորշի)', 'միայն հեղուկ', 'միայն պինդ'], correct: 1, explanation: 'Ջուրը բնության մեջ լինում է հեղուկ, պինդ (սառույց) և գազային (գոլորշի) վիճակներով', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-sci-9', question: 'Ջրի շրջանառության հիմնական շարժիչ ուժը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['Լուսինը', 'Արևը (արևային էներգիան)', 'Քամին', 'Երկիրը'], correct: 1, explanation: 'Արևի էներգիան է ջրի շրջանառության հիմնական շարժիչ ուժը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-sci-10', question: 'Երկրի ամենամեծ օվկիանոսը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['Ատլանտյան', 'Խաղաղ', 'Հնդկական', 'Հյուսիսային Սառուցյալ'], correct: 1, explanation: 'Խաղաղ օվկիանոսն է Երկրի ամենամեծ օվկիանոսը', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Անգլերեն': [
                { id: '5-eng-1', question: 'Fill in with Present Continuous or Simple Present: "The children ___ (play) outside now."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['play', 'plays', 'are playing', 'were playing'], correct: 2, explanation: '"Now" signals Present Continuous: are playing.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-eng-2', question: 'Fill in with Present Continuous or Simple Present: "She usually ___ (read) the newspaper in the morning."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['is reading', 'reads', 'read', 'was reading'], correct: 1, explanation: '"Usually" signals Simple Present: reads.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-eng-3', question: 'Fill in WAS (NOT) / WERE (NOT): "I\'m here today but I ___ here yesterday."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['was', 'were', 'wasn\'t', 'weren\'t'], correct: 2, explanation: '"But" indicates a contrast — I was NOT here yesterday.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-eng-4', question: 'Fill in WAS/WERE: "Jennifer is tall now but she ___ tall two years ago."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['was', 'wasn\'t', 'were', 'weren\'t'], correct: 1, explanation: '"But" shows contrast — she was NOT tall two years ago.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-eng-5', question: 'Write whether the underlined word is adjective or adverb: "Fast runners win races."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['adverb', 'adjective', 'noun', 'verb'], correct: 1, explanation: '"Fast" here modifies the noun "runners" — it is an adjective.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-eng-6', question: 'Write whether the underlined word is adjective or adverb: "She behaved rudely to her boss."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['adjective', 'noun', 'adverb', 'verb'], correct: 2, explanation: '"Rudely" modifies the verb "behaved" — it is an adverb.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-eng-7', question: 'Comparatives: "Tom is ___ (old) his brother."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['old', 'older than', 'oldest', 'more old'], correct: 1, explanation: 'Comparative of "old" = older than.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-eng-8', question: 'Superlatives: "John is ___ (tall) boy in our class."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['taller', 'tall', 'the tallest', 'most tall'], correct: 2, explanation: 'Superlative: the tallest.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-eng-9', question: 'Fill in the preposition of time: "___ Saturday" (specific day)', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['in', 'at', 'on', 'by'], correct: 2, explanation: 'We use "on" with specific days: on Saturday.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-eng-10', question: 'Fill in the preposition of time: "___ 9 o\'clock"', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['on', 'in', 'at', 'by'], correct: 2, explanation: 'We use "at" with specific times: at 9 o\'clock.', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Ռուսերեն': [
                { id: '5-rus-1', question: 'В каком слове есть чередование гласных в корне?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['вода – воды', 'бег – бегать', 'лес – лесной', 'дом – дома'], correct: 0, explanation: 'В слове "вода – воды" есть чередование о//ы в корне', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-rus-2', question: 'Слово «красивый» относится к какой части речи?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['существительное', 'прилагательное', 'глагол', 'наречие'], correct: 1, explanation: '«Красивый» — это прилагательное, так как описывает признак предмета', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-rus-3', question: 'Выберите правильное написание:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['безинтересный', 'безынтересный', 'безинтересный', 'безынтересный'], correct: 0, explanation: 'Правильно пишется "безинтересный" (без- + интересный)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-rus-4', question: 'В предложении «Я пойду в школу завтра» глагол стоит в каком времени?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['настоящее', 'прошедшее', 'будущее', 'неопределённое'], correct: 2, explanation: 'Глагол "пойду" стоит в будущем времени (с частицей -у)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-rus-5', question: 'Синоним к слову «быстрый» (выберите самый подходящий):', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['медленный', 'скорый', 'большой', 'маленький'], correct: 1, explanation: '«Скорый» — синоним к слову «быстрый»', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '5-rus-6', question: 'Пара слов «высокий – низкий» является:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['синонимами', 'антонимами', 'омонимами', 'паронимами'], correct: 1, explanation: '«Высокий – низкий» — антонимы (слова с противоположным значением)', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '5-rus-7', question: 'На какие вопросы обычно отвечает наречие?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['кто? что?', 'какой?', 'как? когда? где? почему?', 'сколько?'], correct: 2, explanation: 'Наречие отвечает на вопросы: как? когда? где? почему? и др.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-rus-8', question: 'Предложение «Солнце светит, и цветы раскрываются» — это:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['простое предложение', 'сложносочинённое', 'сложноподчинённое', 'вопросительное'], correct: 1, explanation: 'Это сложносочинённое предложение (с союзом "и")', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-rus-9', question: 'Слово «лесной» образовано с помощью:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['приставки', 'суффикса', 'сложения основ', 'без аффиксов'], correct: 1, explanation: '«Лесной» = лес (корень) + -н- (суффикс)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-rus-10', question: 'Выберите ошибку в написании:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['необходимый', 'безинтересный', 'нетерпеливый', 'неравный'], correct: 1, explanation: 'Ошибка в слове "безинтересный" — правильно пишется "безынтересный"', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Պատմություն': [
                { id: '5-history-1', question: 'Հայկական լեռնաշխարհի ամենաբարձր գագաթը ո՞րն է:', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Արագած', 'Արարատ', 'Կապուտջուղ', 'Զանգեզուրի լեռնաշղթա'], correct: 1, explanation: 'Արարատը հայկական լեռնաշխարհի ամենաբարձր գագաթն է (4090 մ)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-history-2', question: 'Հայոց թագավորության առաջին թագավորը, ում անունը կրում է «Հայկ» ավանդությունը, ո՞վ էր:', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Տիգրան Մեծ', 'Հայկ', 'Արտաշես', 'Վահագն'], correct: 1, explanation: 'Հայկը համարվում է Հայոց թագավորության առաջին թագավորը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-history-3', question: 'Հայերը քրիստոնեություն ընդունեցին որպես պետական կրոն որ տարում:', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '451 թ.', '387 թ.', '428 թ.'], correct: 0, explanation: 'Հայաստանը 301 թվականին ընդունեց քրիստոնեությունը որպես պետական կրոն', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-history-4', question: 'Մեսրոպ Մաշտոցը հայոց այբուբենը ստեղծեց որ տարում:', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '405 թ.', '451 թ.', '428 թ.'], correct: 1, explanation: 'Մեսրոպ Մաշտոցը 405 թվականին ստեղծեց հայոց այբուբենը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-history-5', question: 'Ավարայրի ճակատամարտը տեղի ունեցավ որ տարում:', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['387 թ.', '428 թ.', '451 թ.', '301 թ.'], correct: 2, explanation: 'Ավարայրի ճակատամարտը տեղի ունեցավ 451 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-history-6', question: 'Վարդանանց պատերազմի գլխավոր հրամանատարը ո՞վ էր:', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Վարդան Մամիկոնյան', 'Վահան Մամիկոնյան', 'Վրամշապուհ', 'Տիրան'], correct: 0, explanation: 'Վարդան Մամիկոնյանը Վարդանանց պատերազմի գլխավոր հրամանատարն էր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-history-7', question: 'Հայաստանը բաժանվեց Բյուզանդիայի և Սասանյան Պարսկաստանի միջև որ տարում:', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['387 թ.', '428 թ.', '451 թ.', '301 թ.'], correct: 0, explanation: '387 թվականին Հայաստանը բաժանվեց Բյուզանդիայի և Սասանյան Պարսկաստանի միջև', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-history-8', question: 'Տիգրան Մեծի թագավորության մայրաքաղաքը ո՞րն էր:', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Արտաշատ', 'Տիգրանակերտ', 'Երևան', 'Վաղարշապատ'], correct: 1, explanation: 'Տիգրանակերտը Տիգրան Մեծի թագավորության մայրաքաղաքն էր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-history-9', question: 'Արտաշես Ա-ն հիմնեց Արտաշեսյան թագավորությունը որ դարում:', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['II դ. մ.թ.ա.', 'I դ. մ.թ.ա.', 'I դ. մ.թ.', 'III դ. մ.թ.ա.'], correct: 0, explanation: 'Արտաշես Ա-ն հիմնեց Արտաշեսյան թագավորությունը մ.թ.ա. II դարում', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-history-10', question: 'Հայոց պատմության մեջ «Երրորդ Հայաստան» ասելով նկատի ունեն ո՞ր պետությունը:', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Կիլիկիայի հայկական թագավորություն', 'Ուրարտու', 'Արտաշեսյան թագավորություն', 'Բագրատունյաց թագավորություն'], correct: 0, explanation: '«Երրորդ Հայաստան» անվանում են Կիլիկիայի հայկական թագավորությունը', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Ինֆորմատիկա': [
                { id: '5-info-1', question: 'Համակարգչի «ուղեղը» կոչվում է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['մոնիտոր', 'պրոցեսոր (CPU)', 'ստեղնաշար', 'կոշտ սկավառակ'], correct: 1, explanation: 'Համակարգչի «ուղեղը» կոչվում է պրոցեսոր (CPU)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-info-2', question: 'RAM-ը կոչվում է նաև', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['մշտական հիշողություն', 'գործառնական հիշողություն', 'ֆլեշ հիշողություն', 'վիդեո հիշողություն'], correct: 1, explanation: 'RAM-ը կոչվում է գործառնական հիշողություն', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-info-3', question: 'Տվյալները երկար ժամանակ պահելու համար օգտագործվում է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['RAM', 'ROM', 'HDD կամ SSD', 'Cache հիշողություն'], correct: 2, explanation: 'Տվյալները երկար ժամանակ պահելու համար օգտագործվում է HDD կամ SSD', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-info-4', question: '1 բայթը հավասար է քանի բիթի:', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['4', '8', '16', '32'], correct: 1, explanation: '1 բայթը հավասար է 8 բիթի', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-info-5', question: '1 կիլոբայթը (KB) հավասար է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['1000 բայթ', '1024 բայթ', '10000 բայթ', '1 միլիոն բայթ'], correct: 1, explanation: '1 կիլոբայթը հավասար է 1024 բայթ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-info-6', question: 'Օպերացիոն համակարգի օրինակ է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['Microsoft Word', 'Windows 11', 'Google Chrome', 'Paint'], correct: 1, explanation: 'Windows 11-ը օպերացիոն համակարգի օրինակ է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-info-7', question: 'Ֆայլի անվան վերջում .jpg ընդլայնումը նշանակում է, որ ֆայլը', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['տեքստային է', 'պատկեր է', 'վիդեո է', 'ձայնային է'], correct: 1, explanation: '.jpg ընդլայնումը նշանակում է, որ ֆայլը պատկեր է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-info-8', question: 'Ինտերնետում կայքեր դիտելու ծրագիրը կոչվում է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['Word', 'բրաուզեր', 'նոթփադ', 'կալկուլյատոր'], correct: 1, explanation: 'Ինտերնետում կայքեր դիտելու ծրագիրը կոչվում է բրաուզեր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-info-9', question: 'Էլեկտրոնային փոստի հասցեի ճիշտ օրինակ է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['www.mail.ru', 'aren123@gmail.com', 'C:\\Documents', '192.168.1.1'], correct: 1, explanation: 'aren123@gmail.com-ը էլեկտրոնային փոստի հասցեի ճիշտ օրինակ է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-info-10', question: 'Ալգորիթմը նշանակում է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['համակարգչի մասեր', 'խնդրի լուծման քայլ առ քայլ հրահանգներ', 'ինտերնետի արագություն', 'ֆայլի անուն'], correct: 1, explanation: 'Ալգորիթմը նշանակում է խնդրի լուծման քայլ առ քայլ հրահանգներ', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Իմ հայրենիք': [
                { id: '5-homeland-1', question: 'Ըստ Աստվածաշնչի, քանի՞ օր և գիշեր տևեց անձրևը ջրհեղեղի ժամանակ', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['15', '20', '40', '45'], correct: 2, explanation: 'Ըստ Աստվածաշնչի, ջրհեղեղի ժամանակ անձրևը տևեց 40 օր և 40 գիշեր', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '5-homeland-2', question: 'Ի՞նչ է Աստվածաշունչը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['հայոց պատմության գիրք', 'Աստծո խոսքը պարունակող սուրբ գիրք', 'Հայ եկեղեցու օրենքների ժողովածու', 'հին հայ բանաստեղծությունների ժողովածու'], correct: 1, explanation: 'Աստվածաշունչը սուրբ գիրք է, որը պարունակում է Աստծո խոսքը', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '5-homeland-3', question: 'Ո՞վ էր Նոյը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['մեղավոր մարդ', 'արդար և բարի մարդ, ում Աստված վստահեց', 'թագավոր', 'մարգարե'], correct: 1, explanation: 'Նոյը արդար և բարի մարդ էր, ուստի Աստված վստահեց նրան տապանի կառուցումը', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '5-homeland-4', question: 'Ի՞նչ է «Ոսկե կանոնը»', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Ոսկե կանոնն ասում է. «Վարվիր ուրիշների հետ այնպես, ինչպես կուզեիր, որ ուրիշները վարվեն քեզ հետ»', 'Ոսկե կանոնը 10 պատվիրաններն են', 'Ոսկե կանոնը ոսկի հավաքելու կանոնն է', 'Ոսկե կանոնը եկեղեցու հիմնական աղոթքն է'], correct: 0, explanation: 'Ոսկե կանոնն ասում է. «Վարվիր ուրիշների հետ այնպես, ինչպես կուզեիր, որ ուրիշները վարվեն քեզ հետ»', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-homeland-5', question: 'Քանի՞ խորհուրդ ունի Հայ Առաքելական Եկեղեցին', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['5', '6', '7', '10'], correct: 2, explanation: 'Հայ Առաքելական Եկեղեցին ունի 7 խորհուրդ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '5-homeland-6', question: 'Հայ Եկեղեցու 7 խորհուրդներից ո՞րն է առաջինը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Ամուսնություն', 'Մկրտություն', 'Հաղորդություն', 'Ձեռնադրություն'], correct: 1, explanation: 'Մկրտությունը Հայ Եկեղեցու 7 խորհուրդներից առաջինն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-homeland-7', question: 'Ո՞ր խորհուրդն է, երբ հավատացյալը ճաշակում է Քրիստոսի մարմինն ու արյունը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Մկրտություն', 'Դրոշմ', 'Հաղորդություն', 'Ապաշխարություն'], correct: 2, explanation: 'Հաղորդությունն է, երբ հավատացյալը ճաշակում է Քրիստոսի մարմինն ու արյունը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '5-homeland-8', question: 'Քանի՞ պատվիրան կա', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['5', '7', '10', '12'], correct: 2, explanation: 'Կան 10 պատվիրան, որոնք Աստված տվեց Մովսեսին', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '5-homeland-9', question: 'Ո՞վ ստացավ 10 պատվիրանները Աստծուց', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Նոյ', 'Աբրահամ', 'Մովսես', 'Դավիթ'], correct: 2, explanation: 'Մովսեսն ստացավ 10 պատվիրանները Աստծուց Սինա լեռան վրա', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '5-homeland-10', question: 'Հայ Եկեղեցու 7 խորհուրդներից ո՞րն է կատարվում քրիստոնեական ամուսնության ժամանակ', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Մկրտություն', 'Ձեռնադրություն', 'Ամուսնություն', 'Հաղորդություն'], correct: 2, explanation: 'Ամուսնության խորհուրդը կատարվում է քրիստոնեական ամուսնության ժամանակ', difficulty: 2, type: 'multiple_choice', points: 1 }
            ]
        };
        // ==================== 6-ՐԴ ԴԱՍԱՐԱՆ ====================
        gameData.questionsDatabase['6'] = {
            'Մայրենի լեզու': [
                { id: '6-hy-1', question: 'Ո՞րն է հայերենի ձայնավորների քանակը:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['6', '7', '8', '9'], correct: 2, explanation: 'Հայերենի ձայնավորների քանակը 8 է (ա, է, ի, ո, ւ, օ, ու, ե)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-hy-2', question: '«Լույս» բառում առկա է', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['երկհնչյուն (դիֆթոնգ)', 'կրկնակի բաղաձայն', 'հնչյունափոխություն', 'առաջադիր'], correct: 0, explanation: '«Լույս» բառում առկա է երկհնչյուն (ու + յ)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-hy-3', question: '«Անհավասար» բառը ճիշտ գրվում է', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['անհավասար', 'անհավասար', 'անհավասար', 'անհավասար'], correct: 0, explanation: '«Անհավասար» բառը ճիշտ գրվում է անհավասար', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-hy-4', question: '«Գրել եմ» բայի ժամանակաձևը', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['ներկա', 'անցյալ անորոշ', 'անցյալ հաստատական', 'ապագա'], correct: 1, explanation: '«Գրել եմ» բայի ժամանակաձևը անցյալ անորոշ է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-hy-5', question: '«Գեղեցիկ – գեղեցկություն» բառերը կապված են', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['հոմանիշներով', 'հականիշներով', 'բառակազմական զույգով', 'հոմոֆոններով'], correct: 2, explanation: '«Գեղեցիկ – գեղեցկություն» բառերը կապված են բառակազմական զույգով', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-hy-6', question: 'Մակբայը կարող է արտահայտել', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['առարկա', 'հատկանիշ', 'գործողության եղանակ, ժամանակ, վայր, պատճառ', 'քանակություն'], correct: 2, explanation: 'Մակբայը կարող է արտահայտել գործողության եղանակ, ժամանակ, վայր, պատճառ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-hy-7', question: '«Թեև անձրև էր գալիս, մենք դուրս եկանք» — սա', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['բարդ միացյալ նախադասություն է', 'բարդ ենթակա նախադասություն (զիջող ստորադաս)', 'պարզ նախադասություն', 'հարցական նախադասություն'], correct: 1, explanation: '«Թեև անձրև էր գալիս, մենք դուրս եկանք» — սա բարդ ենթակա նախադասություն է (զիջող ստորադաս)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-hy-8', question: '«Հայրենասիրություն» բառը կազմված է', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['արմատ + վերջածանց', 'առաջադիր + արմատ + վերջածանց', 'երկու արմատ + կապակցիչ', 'առանց վերջածանցի'], correct: 1, explanation: '«Հայրենասիրություն» բառը կազմված է առաջադիր + արմատ + վերջածանց', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-hy-9', question: '«Քրոջ» բառը որ հոլովի՞ է («քույր» բառից)', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['ուղղական', 'սեռական', 'տրական', 'ներգոյական'], correct: 1, explanation: '«Քրոջ» բառը «քույր» բառից սեռական հոլովի է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-hy-10', question: '«Լավագույն» բառը արտահայտում է', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['համեմատական աստիճան', 'գերադասական աստիճան', 'պարզ աստիճան', 'բացասական աստիճան'], correct: 1, explanation: '«Լավագույն» բառը արտահայտում է գերադասական աստիճան', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Մաթեմատիկա': [
                { id: '6-math-1', question: '–36 + 58 – 15 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['7', '27', '–7', '–27'], correct: 0, explanation: '–36 + 58 – 15 = 7', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-math-2', question: '–72 ÷ (–9) = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['–8', '8', '–64', '64'], correct: 1, explanation: '–72 ÷ (–9) = 8', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-math-3', question: '–5 × (–7) – 11 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['24', '–46', '46', '–24'], correct: 0, explanation: '–5 × (–7) – 11 = 35 – 11 = 24', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-math-4', question: '7/12-ը որպես տասնորդական կոտորակ', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['0,583…', '0,583', '0,58', '0,6'], correct: 0, explanation: '7/12 = 0,583… (պարբերանշ թիվ)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-math-5', question: 'Համեմատի՛ր՝ 3/8 … 0,375', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['>', '<', '='], correct: 2, explanation: '3/8 = 0,375', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-math-6', question: 'Եռանկյունի հիմքը 16 սմ, բարձրությունը 9 սմ, մակերեսը', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['72 սմ²', '144 սմ²', '25 սմ²', '144 սմ'], correct: 0, explanation: 'Մակերես = հիմք × բարձրություն ÷ 2 = 16 × 9 ÷ 2 = 72 սմ²', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-math-7', question: 'Ուղղանկյունի կողմերը 18 սմ և 7 սմ, պարագիծը', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['50 սմ', '126 սմ', '25 սմ', '50 սմ'], correct: 0, explanation: 'Պարագիծ = 2 × (18 + 7) = 50 սմ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-math-8', question: 'Քառակուսի մակերեսը 121 սմ², կողմի երկարությունը', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['11 սմ', '12 սմ', '10 սմ', '13 սմ'], correct: 0, explanation: 'Կողմ = √121 = 11 սմ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-math-9', question: 'a = –4, b = 5, ապա 2a – 3b + 7 =', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['–13', '–3', '3', '–23'], correct: 0, explanation: '2a – 3b + 7 = 2×(–4) – 3×5 + 7 = –8 – 15 + 7 = –13', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-math-10', question: 'Միջին թվաբանականը՝ –10, 8, –2, 14, 0', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['2', '0', '4', '–2'], correct: 0, explanation: 'Միջին թվաբանական = (–10 + 8 + (–2) + 14 + 0) ÷ 5 = 10 ÷ 5 = 2', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-math-11', question: 'Խնդիր՝ Գիրքը արժեր 12000 դրամ։ Նեղչը 35% է։ Որքա՞ն կարժենա գիրքը զեղչից հետո?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['7800 դրամ', '4200 դրամ', '8000 դրամ', '7200 դրամ'], correct: 0, explanation: '12000 – 35% × 12000 = 12000 – 4200 = 7800 դրամ', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Բնագիտություն': [
                { id: '6-sci-1', question: 'Բույսերի մոտ սննդանյութերի և ջրի տեղափոխումը կատարվում է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['միայն արմատներով', 'անոթային համակարգով (ջրատար և սննդատար անոթներով)', 'միայն տերևներով', 'միայն ցողունով'], correct: 1, explanation: 'Բույսերի մոտ սննդանյութերի և ջրի տեղափոխումը կատարվում է անոթային համակարգով', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-sci-2', question: 'Լուսասինթեզի արդյունքում առաջանում է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['ածխաթթու գազ և ջուր', 'թթվածին և գլյուկոզ', 'ազոտ և ջրածին', 'ջուր և ածխածին'], correct: 1, explanation: 'Լուսասինթեզի արդյունքում առաջանում է թթվածին և գլյուկոզ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-sci-3', question: 'Մարդու շնչառական համակարգի հիմնական օրգանը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['սիրտը', 'թոքերը', 'երիկամները', 'լյարդը'], correct: 1, explanation: 'Մարդու շնչառական համակարգի հիմնական օրգանը թոքերն են', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-sci-4', question: 'Արյունը թթվածին է տեղափոխում դեպի բջիջներ', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['սպիտակ գնդիկներով', 'կարմիր գնդիկներով (էրիթրոցիտներով)', 'թրոմբոցիտներով', 'պլազմայով'], correct: 1, explanation: 'Արյունը թթվածին է տեղափոխում դեպի բջիջներ կարմիր գնդիկներով', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-sci-5', question: 'Մարդու մարսողական համակարգում սնունդը սկսում է քայքայվել', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['ստամոքսում', 'բերանում (թքի ֆերմենտներով)', 'բարակ աղիքում', 'հաստ աղիքում'], correct: 1, explanation: 'Մարդու մարսողական համակարգում սնունդը սկսում է քայքայվել բերանում', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-sci-6', question: 'Երկրի մթնոլորտի ամենացածր շերտը կոչվում է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['տրոպոսֆերա', 'ստրատոսֆերա', 'մեզոսֆերա', 'թերմոսֆերա'], correct: 0, explanation: 'Երկրի մթնոլորտի ամենացածր շերտը կոչվում է տրոպոսֆերա', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-sci-7', question: 'Ջրի շրջանառության մեջ գոլորշիացումը տեղի է ունենում հիմնականում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['օվկիանոսներից և լճերից', 'գետերից', 'անձրևից', 'ձյունից'], correct: 0, explanation: 'Ջրի շրջանառության մեջ գոլորշիացումը տեղի է ունենում հիմնականում օվկիանոսներից և լճերից', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-sci-8', question: 'Երկրի մակերևույթի մոտ 71%-ը զբաղեցնում է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['ցամաքը', 'ջուրը', 'անտառները', 'անապատները'], correct: 1, explanation: 'Երկրի մակերևույթի մոտ 71%-ը զբաղեցնում է ջուրը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-sci-9', question: 'Աշխարհի ամենամեծ օվկիանոսը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['Ատլանտյան', 'Հնդկական', 'Խաղաղ', 'Հյուսիսային Սառուցյալ'], correct: 2, explanation: 'Աշխարհի ամենամեծ օվկիանոսը Խաղաղն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-sci-10', question: 'Բնական պաշարներից ո՞րն է վերականգնվող', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['նավթ', 'ածուխ', 'անտառ', 'բնական գազ'], correct: 2, explanation: 'Բնական պաշարներից վերականգնվողը անտառն է', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Անգլերեն': [
                { id: '6-eng-1', question: 'What is the capital of the USA?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['New York', 'Washington D.C.', 'Los Angeles', 'Chicago'], correct: 1, explanation: 'The capital of the USA is Washington D.C.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-eng-2', question: 'What is the opposite of "big"?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['large', 'huge', 'small', 'tall'], correct: 2, explanation: 'The opposite of big is small', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '6-eng-3', question: 'What is the plural of "mouse"?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['mouses', 'mice', 'mouse', 'mices'], correct: 1, explanation: 'The plural of mouse is mice', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-eng-4', question: 'What do you call a baby cat?', image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400&h=200&fit=crop&crop=center', options: ['puppy', 'kitten', 'cub', 'calf'], correct: 1, explanation: 'A baby cat is called a kitten', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '6-eng-5', question: 'What color is the sky on a clear day?', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop&crop=center', options: ['gray', 'blue', 'white', 'black'], correct: 1, explanation: 'The sky is blue on a clear day', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '6-eng-6', question: 'What is the time? (4:15)', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['four o\'clock', 'quarter past four', 'half past four', 'quarter to five'], correct: 1, explanation: '4:15 is quarter past four', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-eng-7', question: 'What month comes after June?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['May', 'July', 'August', 'September'], correct: 1, explanation: 'July comes after June', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '6-eng-8', question: 'What is the opposite of "hot"?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['warm', 'cold', 'cool', 'chilly'], correct: 1, explanation: 'The opposite of hot is cold', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '6-eng-9', question: 'What do you use to erase a pencil mark?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['pen', 'ruler', 'eraser', 'sharpener'], correct: 2, explanation: 'We use an eraser to erase pencil marks', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '6-eng-10', question: 'What is the capital of Russia?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['St. Petersburg', 'Moscow', 'Kiev', 'Minsk'], correct: 1, explanation: 'The capital of Russia is Moscow', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Ռուսերեն': [
                { id: '6-rus-1', question: 'В каком слове происходит чередование гласных в корне?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['вода — воды', 'лес — лесной', 'бег — бегать', 'дом — дома'], correct: 0, explanation: 'В слове «вода — воды» происходит чередование о//ы в корне', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-rus-2', question: 'Слово «прекрасный» относится к какой части речи?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['существительное', 'прилагательное', 'глагол', 'наречие'], correct: 1, explanation: '«Прекрасный» — это прилагательное, так как описывает признак предмета', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-rus-3', question: 'Выберите правильное написание:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['безынтересный', 'безинтересный', 'безынтересный', 'безынтересный'], correct: 0, explanation: 'Правильно пишется «безынтересный» (без- + интересный)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-rus-4', question: 'Глагол «я напишу» стоит в каком времени?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['настоящее', 'прошедшее', 'будущее', 'сослагательное'], correct: 2, explanation: 'Глагол «я напишу» стоит в будущем времени', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-rus-5', question: 'Синоним к слову «быстрый» (самый подходящий):', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['медленный', 'скорый', 'большой', 'тихий'], correct: 1, explanation: '«Скорый» — синоним к слову «быстрый»', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '6-rus-6', question: 'Пара слов «высокий — низкий» является:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['синонимами', 'антонимами', 'омонимами', 'паронимами'], correct: 1, explanation: '«Высокий — низкий» — антонимы (слова с противоположным значением)', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '6-rus-7', question: 'На какие вопросы чаще всего отвечает наречие?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['кто? что?', 'какой?', 'как? когда? где? почему?', 'сколько?'], correct: 2, explanation: 'Наречие отвечает на вопросы: как? когда? где? почему? и др.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-rus-8', question: 'Предложение «Хотя шёл дождь, мы всё равно пошли гулять» — это:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['простое предложение', 'сложносочинённое', 'сложноподчинённое (уступительное)', 'вопросительное'], correct: 2, explanation: 'Это сложноподчинённое предложение с уступительным союзом «хотя»', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-rus-9', question: 'Слово «лесной» образовано при помощи:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['приставки', 'суффикса', 'сложения основ', 'без аффиксов'], correct: 1, explanation: '«Лесной» = лес (корень) + -н- (суффикс)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-rus-10', question: 'Выберите ошибку в написании:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['необходимый', 'безинтересный', 'нетерпеливый', 'неравный'], correct: 1, explanation: 'Ошибка в слове «безинтересный» — правильно пишется «безынтересный»', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Պատմություն': [
                { id: '6-history-1', question: 'Ուրարտու պետությունը (Վանական թագավորություն) գոյություն է ունեցել մ.թ.ա.', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['XIII–VI դդ.', 'IX–VI դդ.', 'VII–IV դդ.', 'V–III դդ.'], correct: 1, explanation: 'Ուրարտու պետությունը գոյություն է ունեցել մ.թ.ա. IX–VI դդ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-history-2', question: 'Ուրարտուի ամենահայտնի թագավորներից մեկը, ով կառուցել է Ռուսա II-ի ջրանցքը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Արգիշտի I', 'Սարդուր I', 'Ռուսա II', 'Մենուա'], correct: 2, explanation: 'Ռուսա II-ն է կառուցել Ռուսա II-ի ջրանցքը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-history-3', question: 'Հայկական առաջին պետությունը՝ Հայաստանի թագավորությունը, հիմնադրվել է մ.թ.ա.', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['782 թ.', '600 թ.', '189 թ.', '190 թ.'], correct: 2, explanation: 'Հայաստանի թագավորությունը հիմնադրվել է մ.թ.ա. 189 թ. (Արտաշես I-ի կողմից)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-history-4', question: 'Տիգրան Մեծի թագավորության մայրաքաղաքը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Արտաշատ', 'Տիգրանակերտ', 'Երևան', 'Վաղարշապատ'], correct: 1, explanation: 'Տիգրան Մեծի թագավորության մայրաքաղաքը Տիգրանակերտն էր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-history-5', question: 'Հայաստանը պաշտոնապես քրիստոնեություն ընդունեց որպես պետական կրոն', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '387 թ.', '405 թ.', '451 թ.'], correct: 0, explanation: 'Հայաստանը քրիստոնեություն ընդունեց 301 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-history-6', question: 'Հայոց այբուբենը ստեղծվել է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '387 թ.', '405 թ.', '451 թ.'], correct: 2, explanation: 'Հայոց այբուբենը ստեղծվել է 405 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-history-7', question: 'Ավարայրի ճակատամարտը տեղի է ունեցել', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['387 թ.', '405 թ.', '451 թ.', '428 թ.'], correct: 2, explanation: 'Ավարայրի ճակատամարտը տեղի է ունեցել 451 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-history-8', question: 'Ավարայրի ճակատամարտի հայկական զորքերի գլխավոր հրամանատարը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Վահան Մամիկոնյան', 'Վարդան Մամիկոնյան', 'Վրամշապուհ', 'Արտաշես'], correct: 1, explanation: 'Ավարայրի ճակատամարտի հայկական զորքերի գլխավոր հրամանատարը Վարդան Մամիկոնյանն էր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-history-9', question: 'Հայաստանը բաժանվեց Բյուզանդիայի և Սասանյան Պարսկաստանի միջև', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '387 թ.', '405 թ.', '451 թ.'], correct: 1, explanation: 'Հայաստանը բաժանվեց Բյուզանդիայի և Սասանյան Պարսկաստանի միջև 387 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '6-history-10', question: 'Բագրատունյաց թագավորության մայրաքաղաքը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Անի', 'Կարս', 'Դվին', 'Արտաշատ'], correct: 0, explanation: 'Բագրատունյաց թագավորության մայրաքաղաքը Անին էր', difficulty: 2, type: 'multiple_choice', points: 1 }
            ]
        };
        // ==================== 7-ՐԴ ԴԱՍԱՐԱՆ ====================
        gameData.questionsDatabase['7'] = {
            'Մայրենի լեզու': [
                { id: '7-hy-1', question: 'Ո՞ր բառը կազմված է միաժամանակ առաջադիրով և վերջածանցով', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['անտառային', 'անհավասարություն', 'անտառախառն', 'անտառանոց'], correct: 1, explanation: '«Անհավասարություն» բառը կազմված է առաջադիրով (ան-) և վերջածանցով (-ություն)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-hy-2', question: '«Լույս – լուսավոր – լուսաբաց» շարքում տեղի է ունեցել', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['հնչյունափոխություն', 'ձայնափոխություն', 'բաղաձայնների փոխարինում', 'առաջադիրի կիրառում'], correct: 1, explanation: 'Շարքում տեղի է ունեցել ձայնափոխություն (ւ → ա, ւ → ա)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-hy-3', question: '«Գրել եմ» և «գրելիս» բայերի ձևերը համապատասխանաբար', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['անցյալ անորոշ + անորոշ դերբայ', 'անցյալ հաստատական + ներկա դերբայ', 'ապագա + անցյալ դերբայ', 'ներկա + ապագա դերբայ'], correct: 0, explanation: '«Գրել եմ» անցյալ անորոշ է, «գրելիս»՝ անորոշ դերբայ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-hy-4', question: '«Որքան շուտ գաս, այնքան ավելի լավ» նախադասությունը', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['համեմատական բարդ նախադասություն է', 'պատճառաբանական բարդ ենթակա է', 'պայմանական բարդ ենթակա է', 'նպատակային բարդ ենթակա է'], correct: 0, explanation: 'Սա համեմատական բարդ նախադասություն է (քան... այնքան)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-hy-5', question: '«Անհրաժեշտ» բառը ճիշտ գրվում է', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['անհրաժեշտ', 'անհրաժեշտ', 'անհրաժեշտ', 'անհրաժեշտ'], correct: 0, explanation: '«Անհրաժեշտ» բառը ճիշտ գրվում է անհրաժեշտ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-hy-6', question: '«Լավագույն» բառի հականիշը ոճաբանորեն ամենահարմարն է', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['վատագույն', 'ամենավատ', 'ոչ լավագույն', 'վատագույնը'], correct: 1, explanation: '«Լավագույն» բառի հականիշը ոճաբանորեն ամենահարմարն է «ամենավատ»', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-hy-7', question: '«Որպեսզի» շաղկապը ներմուծում է', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['պատճառաբանական ստորադաս մաս', 'նպատակային ստորադաս մաս', 'պայմանական ստորադաս մաս', 'ժամանակային ստորադաս մաս'], correct: 1, explanation: '«Որպեսզի» շաղկապը ներմուծում է նպատակային ստորադաս մաս', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-hy-8', question: '«Թեև …, այնուամենայնիվ …» կառուցվածքը արտահայտում է', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['զիջում', 'պատճառ', 'պայման', 'նպատակ'], correct: 0, explanation: '«Թեև …, այնուամենայնիվ …» կառուցվածքը արտահայտում է զիջում', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-hy-9', question: '«Հայրենասեր» բառը', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['պարզ բառ է', 'բարդ բառ է', 'առաջադիրով բառ է', 'վերջածանցով բառ է'], correct: 1, explanation: '«Հայրենասեր» բառը բարդ բառ է (հայրեն + ասեր)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-hy-10', question: '«Մենք գնացինք անտառ, որտեղ շատ ծառեր կային» — «որտեղ»-ը', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['հարցական դերանուն է', 'հարաբերական դերանուն է', 'ցուցական դերանուն է', 'սահմանական դերանուն է'], correct: 1, explanation: '«Որտեղ»-ը հարաբերական դերանուն է', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Մաթեմատիկա': [
                { id: '7-math-1', question: 'Հաշվի՛ր՝ –48 + 76 – 29 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['–1', '–101', '–1', '–53'], correct: 0, explanation: '–48 + 76 – 29 = 28 – 29 = –1', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-math-2', question: '–96 ÷ (–12) × (–2) = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['–16', '16', '–8', '8'], correct: 1, explanation: '–96 ÷ (–12) × (–2) = 8 × (–2) = –16', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-math-3', question: 'Եթե a = –5, b = –3, ապա 4a – 3b + 7 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['–4', '–20', '4', '–10'], correct: 0, explanation: '4a – 3b + 7 = 4×(–5) – 3×(–3) + 7 = –20 + 9 + 7 = –4', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-math-4', question: '7/12 + 5/18 = ? (ընդհանուր հայտարարով)', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['31/36', '12/30', '31/36', '17/30'], correct: 0, explanation: '7/12 + 5/18 = 21/36 + 10/36 = 31/36', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-math-5', question: '5 2/7 – 3 5/6 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['1 17/42', '1 5/42', '2 3/42', '1 29/42'], correct: 3, explanation: '5 2/7 – 3 5/6 = 37/7 – 23/6 = 222/42 – 161/42 = 61/42 = 1 19/42', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-math-6', question: '0,75-ի 240%-ը որքա՞ն է', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['1,8', '1,2', '0,18', '1,8'], correct: 0, explanation: '0,75 × 240% = 0,75 × 2,4 = 1,8', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-math-7', question: 'Եթե թվի 35%-ը 84 է, ապա թիվը', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['240', '294', '120', '168'], correct: 0, explanation: 'թիվ × 35% = 84, թիվ × 0,35 = 84, թիվ = 84 ÷ 0,35 = 240', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-math-8', question: 'Համամասնություն՝ 9 : 24 = 15 : x, x = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['40', '36', '45', '30'], correct: 0, explanation: '9 : 24 = 15 : x, 9x = 24 × 15, 9x = 360, x = 40', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-math-9', question: 'Հաշվի՛ր եռանկյունի մակերեսը, եթե հիմքը 20 սմ է, բարձրությունը՝ 9 սմ', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['90 սմ²', '180 սմ²', '29 սմ', '90 սմ²'], correct: 0, explanation: 'Մակերես = հիմք × բարձրություն ÷ 2 = 20 × 9 ÷ 2 = 90 սմ²', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-math-10', question: 'Խնդիր՝ Խանութում կոշիկը արժեր 18000 դրամ։ Առաջինը զեղչեցին 20%-ով, հետո այդ գնից ևս 15% զեղչեցին։ Վերջնական գինը որքա՞ն է:', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['12240 դրամ', '12600 դրամ', '10800 դրամ', '12240 դրամ'], correct: 0, explanation: '18000 – 20% × 18000 = 18000 – 3600 = 14400, 14400 – 15% × 14400 = 14400 – 2160 = 12240 դրամ', difficulty: 2, type: 'multiple_choice', points: 1 }
              
            ],
            'Ֆիզիկա': [
                { id: '7-physics-1', question: 'Մեխանիկական շարժման հիմնական բնութագրիչներից մեկը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['ջերմաստիճանը', 'արագությունը', 'ճնշումը', 'խտությունը'], correct: 1, explanation: 'Մեխանիկական շարժման հիմնական բնութագրիչներից մեկը արագությունն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-physics-2', question: 'Միատեսակ ուղիղգիծ շարժման դեպքում արագությունը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['մշտապես փոխվում է', 'հավասար է զրոյի', 'մնում է հաստատուն', 'մեծանում է ժամանակի հետ'], correct: 2, explanation: 'Միատեսակ ուղիղգիծ շարժման դեպքում արագությունը մնում է հաստատուն', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-physics-3', question: 'Արագությունը չափվում է', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['մ/վ²-ով', 'մ/վ-ով', 'կգ-ով', 'Ն-ով'], correct: 1, explanation: 'Արագությունը չափվում է մ/վ-ով', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-physics-4', question: 'Ուղղահայաց նետված մարմնի ամենաբարձր կետում արագությունը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['առավելագույն է', 'հավասար է զրոյի', 'նվազագույն է (բացի զրոյից)', 'բացասական է'], correct: 1, explanation: 'Ուղղահայաց նետված մարմնի ամենաբարձր կետում արագությունը հավասար է զրոյի', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-physics-5', question: 'Նյութի խտությունը հաշվվում է բանաձևով', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['ρ = m / V', 'ρ = V / m', 'ρ = F / S', 'ρ = P / t'], correct: 0, explanation: 'Նյութի խտությունը հաշվվում է ρ = m / V', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-physics-6', question: 'Եթե մարմնի զանգվածը 2 կգ է, իսկ ծավալը՝ 0,005 մ³, ապա խտությունը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['400 կգ/մ³', '250 կգ/մ³', '400 կգ/մ³', '0,0025 կգ/մ³'], correct: 0, explanation: 'ρ = m/V = 2/0,005 = 400 կգ/մ³', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-physics-7', question: 'Արկի շարժման ընթացքում նրա վրա գործում է', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['միայն ծանրության ուժը', 'միայն օդի դիմադրության ուժը', 'ծանրության և օդի դիմադրության ուժերը', 'միայն շփման ուժը'], correct: 2, explanation: 'Արկի շարժման ընթացքում նրա վրա գործում է ծանրության և օդի դիմադրության ուժերը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-physics-8', question: 'Տինետիկ էներգիայի բանաձևը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['Eк = mgh', 'Eк = mv²/2', 'Eк = F × s', 'Eк = P × t'], correct: 1, explanation: 'Տինետիկ էներգիայի բանաձևը Eк = mv²/2', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-physics-9', question: 'Նյուտոնի առաջին օրենքը կոչվում է նաև', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['իներցիայի օրենք', 'գործողության և հակագործողության օրենք', 'ուժի և արագացման կապի օրենք', 'ծանրության օրենք'], correct: 0, explanation: 'Նյուտոնի առաջին օրենքը կոչվում է իներցիայի օրենք', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-physics-10', question: 'Եթե մարմնի վրա գործող ուժերի հանրագումարը զրոյական է, ապա մարմինը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['շարժվում է հավասարարագացված', 'հանգստանում է կամ շարժվում է միատեսակ ուղիղգիծ', 'արագանում է', 'դանդաղում է'], correct: 1, explanation: 'Մարմինը հանգստանում է կամ շարժվում է միատեսակ ուղիղգիծ', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Քիմիա': [
                { id: '7-chem-1', question: 'Ո՞րն է ջրի քիմիական բանաձևը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['H₂O', 'CO₂', 'NaCl', 'O₂'], correct: 0, explanation: 'Ջրի քիմիական բանաձևն է H₂O', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '7-chem-2', question: 'Ո՞րն է ածխաթթու գազի բանաձևը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['CO₂', 'H₂O', 'O₂', 'N₂'], correct: 0, explanation: 'Ածխաթթու գազի բանաձևն է CO₂', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '7-chem-3', question: 'Ո՞րն է թթվածնի բանաձևը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['O₂', 'O₃', 'H₂O', 'CO₂'], correct: 0, explanation: 'Թթվածնի բանաձևն է O₂', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '7-chem-4', question: 'Ո՞րն է աղի բանաձևը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['NaCl', 'HCl', 'NaOH', 'Na₂CO₃'], correct: 0, explanation: 'Կերակրի աղի բանաձևն է NaCl', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '7-chem-5', question: 'Ո՞րն է ամենաթեթև գազը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['ջրածին', 'թթվածին', 'ազոտ', 'ածխաթթու գազ'], correct: 0, explanation: 'Ջրածինն է ամենաթեթև գազը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-chem-6', question: 'Քանի՞ տարր կա պարբերական համակարգում', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['108', '118', '128', '138'], correct: 1, explanation: 'Պարբերական համակարգում կա 118 տարր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-chem-7', question: 'Ո՞րն է ոսկու քիմիական նշանը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['Ag', 'Au', 'Fe', 'Cu'], correct: 1, explanation: 'Ոսկու քիմիական նշանն է Au', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-chem-8', question: 'Ո՞րն է արծաթի քիմիական նշանը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['Ag', 'Au', 'Fe', 'Cu'], correct: 0, explanation: 'Արծաթի քիմիական նշանն է Ag', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-chem-9', question: 'Ո՞րն է երկաթի քիմիական նշանը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['Fe', 'F', 'Fr', 'Fi'], correct: 0, explanation: 'Երկաթի քիմիական նշանն է Fe', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-chem-10', question: 'Ո՞րն է պղնձի քիմիական նշանը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['Cu', 'Co', 'Cp', 'Cn'], correct: 0, explanation: 'Պղնձի քիմիական նշանն է Cu', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Կենսաբանություն': [
                { id: '7-bio-1', question: 'Ո՞րն է մարդու ամենամեծ օրգանը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['սիրտ', 'լյարդ', 'մաշկ', 'թոքեր'], correct: 2, explanation: 'Մաշկը մարդու ամենամեծ օրգանն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-bio-2', question: 'Քանի՞ ատամ ունի մեծահասակ մարդը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['28', '30', '32', '34'], correct: 2, explanation: 'Մեծահասակ մարդը ունի 32 ատամ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-bio-3', question: 'Ո՞րն է մարդու կմախքի ամենաերկար ոսկորը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['ազդրոսկր', 'սրունքոսկր', 'բազկոսկր', 'ողնաշար'], correct: 0, explanation: 'Ազդրոսկրը մարդու ամենաերկար ոսկորն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-bio-4', question: 'Ո՞րն է մարդու ամենափոքր ոսկորը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['ականջի ոսկրիկ', 'դաստակի ոսկոր', 'մատի ոսկոր', 'քթի ոսկոր'], correct: 0, explanation: 'Ականջի ոսկրիկը մարդու ամենափոքր ոսկորն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-bio-5', question: 'Ո՞ր օրգանն է մղում արյունը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['սիրտ', 'թոքեր', 'լյարդ', 'երիկամ'], correct: 0, explanation: 'Սիրտն է մղում արյունը', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '7-bio-6', question: 'Ո՞ր օրգանն է մաքրում արյունը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['սիրտ', 'թոքեր', 'լյարդ', 'երիկամ'], correct: 3, explanation: 'Երիկամներն են մաքրում արյունը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-bio-7', question: 'Ո՞ր օրգանն է արտադրում ինսուլին', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['լյարդ', 'ենթաստամոքսային գեղձ', 'ստամոքս', 'փայծաղ'], correct: 1, explanation: 'Ենթաստամոքսային գեղձն է արտադրում ինսուլին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-bio-8', question: 'Քանի՞ փորոք ունի մարդու սիրտը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['1', '2', '3', '4'], correct: 1, explanation: 'Մարդու սիրտը ունի 2 փորոք', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-bio-9', question: 'Քանի՞ նախասիրտ ունի մարդու սիրտը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['1', '2', '3', '4'], correct: 1, explanation: 'Մարդու սիրտը ունի 2 նախասիրտ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-bio-10', question: 'Ո՞րն է մարդու կմախքի հիմնական մասը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['ողնաշար', 'գանգ', 'կողեր', 'վերջույթներ'], correct: 0, explanation: 'Ողնաշարը մարդու կմախքի հիմնական մասն է', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Անգլերեն': [
                { id: '7-eng-1', question: 'Replace the personal pronoun with a possessive pronoun: "These pencils are (you) ___."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['your', 'you', 'yours', 'yourself'], correct: 2, explanation: 'After the verb "are" we use possessive pronoun: yours.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-eng-2', question: 'Replace with possessive pronoun: "The blue ball is (I) ___."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['me', 'my', 'mine', 'myself'], correct: 2, explanation: 'After a verb (is), use the absolute possessive: mine.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-eng-3', question: 'Choose the correct form: "She burst into ___ (tear/tears) when she heard the bad news."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['tear', 'tears', 'tearing', 'teared'], correct: 1, explanation: '"Burst into tears" is a fixed expression — plural.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-eng-4', question: 'Choose "either during or for": "My uncle has been working as a mechanic ___ twenty-five years."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['during', 'for', 'since', 'while'], correct: 1, explanation: '"For" is used with a period of time (twenty-five years).', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-eng-5', question: 'Choose "either during or for": "We decided not to go to France ___ the high season."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['for', 'during', 'since', 'in'], correct: 1, explanation: '"During" is used with a named period (the high season).', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-eng-6', question: 'Choose "between" or "among": "She was standing ___ Mary and Peter."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['among', 'between', 'beside', 'near'], correct: 1, explanation: '"Between" is used when referring to two people/things.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-eng-7', question: 'Choose "between" or "among": "Our house is ___ the woods, the river and the village."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['between', 'among', 'beside', 'within'], correct: 0, explanation: '"Between" can be used with three or more clearly distinct things.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-eng-8', question: 'Match: Which word means "tending to work with energy and commitment; diligent"?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Lazy', 'Hardworking', 'Wise', 'Stupid'], correct: 1, explanation: '"Hardworking" means diligent, working with energy and commitment.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-eng-9', question: 'Match: Which word means "having or showing experience, knowledge, and good judgement"?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Lazy', 'Stupid', 'Wise', 'Inventive'], correct: 2, explanation: '"Wise" means having experience, knowledge, and good judgement.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-eng-10', question: 'Match: Which word means "having the ability to create or design new things; thinking originally"?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Stupid', 'Hardworking', 'Wise', 'Inventive'], correct: 3, explanation: '"Inventive" means having the ability to create or design new things.', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Ռուսերեն': [
                { id: '7-rus-1', question: 'В каком слове есть чередование гласных в корне?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['вода — воды', 'лес — лесной', 'бег — бегать', 'дом — дома'], correct: 0, explanation: 'Чередование гласных в корне есть в слове "вода — воды"', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-rus-2', question: 'Слово «прекраснейший» относится к какой степени сравнения прилагательного?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['положительная', 'сравнительная', 'превосходная', 'нулевая'], correct: 2, explanation: 'Слово «прекраснейший» относится к превосходной степени сравнения прилагательного', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-rus-3', question: 'Выберите правильное написание:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['безынтересный', 'безинтересный', 'безынтересный', 'безынтересный'], correct: 0, explanation: 'Правильное написание: безынтересный', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-rus-4', question: 'Глагол «я буду писать» стоит в каком времени?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['настоящее', 'прошедшее', 'будущее сложное', 'будущее простое'], correct: 2, explanation: 'Глагол «я буду писать» стоит в будущем сложном времени', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-rus-5', question: 'Синоним к слову «огромный» (самый подходящий):', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['маленький', 'громадный', 'средний', 'обычный'], correct: 1, explanation: 'Синоним к слову «огромный» — «громадный»', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-rus-6', question: 'Пара слов «радость — печаль» является:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['синонимами', 'антонимами', 'омонимами', 'паронимами'], correct: 1, explanation: 'Пара слов «радость — печаль» является антонимами', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-rus-7', question: 'На какие вопросы отвечает обстоятельство?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['кто? что?', 'какой?', 'как? когда? где? почему? зачем?', 'сколько?'], correct: 2, explanation: 'Обстоятельство отвечает на вопросы: как? когда? где? почему? зачем?', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-rus-8', question: 'Предложение «Хотя было очень холодно, мы всё равно пошли кататься на лыжах» — это:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['простое предложение', 'сложносочинённое', 'сложноподчинённое (уступительное)', 'бессоюзное сложное'], correct: 2, explanation: 'Это сложноподчинённое предложение с уступительным союзом «хотя»', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-rus-9', question: 'Слово «небольшой» образовано при помощи:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['приставки', 'суффикса', 'приставки и суффикса', 'сложения основ'], correct: 2, explanation: 'Слово «небольшой» образовано при помощи приставки «не-» и суффикса «-ой»', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-rus-10', question: 'Какое предложение сложноподчинённое?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Я читаю книгу, и брат смотрит телевизор', 'Я читаю книгу, которую мне подарили', 'Я читаю книгу и смотрю телевизор', 'Книга интересная, но длинная'], correct: 1, explanation: 'Предложение «Я читаю книгу, которую мне подарили» является сложноподчинённым', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Պատմություն': [
                { id: '7-history-1', question: 'Ուրարտու պետության ամենահայտնի թագավորներից մեկը, ում ժամանակ կառուցվել է Ռուսա II-ի ջրանցքը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Արգիշտի I', 'Սարդուր II', 'Ռուսա II', 'Մենուա'], correct: 2, explanation: 'Ռուսա II-ի ջրանցքը կառուցվել է Ռուսա II թագավորի օրոք', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-history-2', question: 'Հայաստանի թագավորությունը (Արտաշեսյան թագավորություն) հիմնադրվել է մ.թ.ա.', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['189 թ.', '190 թ.', '200 թ.', '782 թ.'], correct: 0, explanation: 'Հայաստանի թագավորությունը հիմնադրվել է մ.թ.ա. 189 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-history-3', question: 'Տիգրան Մեծի թագավորության ընթացքում Հայաստանը հասել է իր ամենամեծ տարածքային ընդարձակմանը մ.թ.ա.', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['I դարի սկզբին', 'II դարի վերջին', 'III դարի սկզբին', 'I դարի կեսերին'], correct: 0, explanation: 'Տիգրան Մեծի թագավորության ընթացքում Հայաստանը հասել է իր ամենամեծ տարածքային ընդարձակմանը մ.թ.ա. I դարի սկզբին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-history-4', question: 'Հայաստանը պաշտոնապես քրիստոնեություն ընդունեց որպես պետական կրոն', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '387 թ.', '405 թ.', '451 թ.'], correct: 0, explanation: 'Հայաստանը քրիստոնեություն ընդունեց 301 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-history-5', question: 'Մեսրոպ Մաշտոցը հայոց այբուբենը ստեղծեց', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '387 թ.', '405 թ.', '451 թ.'], correct: 2, explanation: 'Մեսրոպ Մաշտոցը հայոց այբուբենը ստեղծեց 405 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-history-6', question: 'Ավարայրի ճակատամարտը տեղի ունեցավ', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['387 թ.', '405 թ.', '451 թ.', '428 թ.'], correct: 2, explanation: 'Ավարայրի ճակատամարտը տեղի ունեցավ 451 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-history-7', question: 'Ավարայրի ճակատամարտի հայկական զորքերի գլխավոր հրամանատարը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Վահան Մամիկոնյան', 'Վարդան Մամիկոնյան', 'Վրամշապուհ', 'Արտաշես'], correct: 1, explanation: 'Ավարայրի ճակատամարտի հայկական զորքերի գլխավոր հրամանատարը Վարդան Մամիկոնյանն էր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-history-8', question: 'Հայաստանը բաժանվեց Բյուզանդիայի և Սասանյան Պարսկաստանի միջև', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '387 թ.', '405 թ.', '451 թ.'], correct: 1, explanation: 'Հայաստանը բաժանվեց Բյուզանդիայի և Սասանյան Պարսկաստանի միջև 387 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-history-9', question: 'Բագրատունյաց թագավորության մայրաքաղաքը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Անի', 'Կարս', 'Դվին', 'Արտաշատ'], correct: 0, explanation: 'Բագրատունյաց թագավորության մայրաքաղաքը Անին էր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-history-10', question: 'Անին սելջուկյան թուրքերը գրավեցին', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['1045 թ.', '1064 թ.', '1071 թ.', '1080 թ.'], correct: 1, explanation: 'Անին սելջուկյան թուրքերը գրավեցին 1064 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
                'Համաշխարհային պատմություն': [
                { id: '7-world-1', question: 'Հին Եգիպտոսի ամենահայտնի բուրգը, որը կառուցվել է Քեոփսի (Խուֆուի) համար', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Ստուփա', 'Գիզայի մեծ բուրգը', 'Զիկկուրատ', 'Պանթեոն'], correct: 1, explanation: 'Գիզայի մեծ բուրգը կառուցվել է Քեոփսի համար', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-world-2', question: 'Հին Հունաստանի ամենահայտնի ժողովրդավարական պոլիսը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Սպարտա', 'Աթենք', 'Կորնթոս', 'Թեբե'], correct: 1, explanation: 'Աթենքը եղել է Հին Հունաստանի ամենահայտնի ժողովրդավարական պոլիսը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-world-3', question: 'Մարաթոնյան ճակատամարտը տեղի է ունեցել մ.թ.ա.', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['490 թ.', '480 թ.', '431 թ.', '338 թ.'], correct: 0, explanation: 'Մարաթոնյան ճակատամարտը տեղի է ունեցել մ.թ.ա. 490 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-world-4', question: 'Ալեքսանդր Մակեդոնացին մահացել է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['323 թ. մ.թ.ա.', '356 թ. մ.թ.ա.', '336 թ. մ.թ.ա.', '301 թ. մ.թ.ա.'], correct: 0, explanation: 'Ալեքսանդր Մակեդոնացին մահացել է մ.թ.ա. 323 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-world-5', question: 'Հռոմեական կայսրության առաջին կայսրը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Յուլիոս Կեսար', 'Օկտավիանոս Ավգուստոս', 'Ներոն', 'Կոնստանտին'], correct: 1, explanation: 'Հռոմեական կայսրության առաջին կայսրը Օկտավիանոս Ավգուստոսն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-world-6', question: 'Հռոմեական կայսրությունը պաշտոնապես բաժանվել է Արևմտյան և Արևելյան մասերի', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['395 թ.', '476 թ.', '330 թ.', '1453 թ.'], correct: 0, explanation: 'Հռոմեական կայսրությունը պաշտոնապես բաժանվել է 395 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-world-7', question: 'Միջնադարյան Եվրոպայում ֆեոդալական համակարգի հիմնական սյունը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['առևտուրը', 'վասալիտետը և սենյորիտետը', 'քաղաքային ինքնակառավարումը', 'թագավորական իշխանությունը'], correct: 1, explanation: 'Միջնադարյան Եվրոպայում ֆեոդալական համակարգի հիմնական սյունը վասալիտետը և սենյորիտետն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-world-8', question: 'Խաչակրաց արշավանքները սկսվել են', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['1095 թ.', '1054 թ.', '1204 թ.', '1453 թ.'], correct: 0, explanation: 'Խաչակրաց արշավանքները սկսվել են 1095 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-world-9', question: 'Բյուզանդիայի մայրաքաղաքը ընկել է օսմանյան թուրքերի ձեռքը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['1204 թ.', '1453 թ.', '1099 թ.', '476 թ.'], correct: 1, explanation: 'Բյուզանդիայի մայրաքաղաքը ընկել է օսմանյան թուրքերի ձեռքը 1453 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-world-10', question: 'Վերածննդի դարաշրջանի սկիզբը Իտալիայում համարվում է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['XIV դարի կեսեր', 'XV դարի սկիզբ', 'XVI դարի սկիզբ', 'XIII դարի վերջ'], correct: 0, explanation: 'Վերածննդի դարաշրջանի սկիզբը Իտալիայում համարվում է XIV դարի կեսեր', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Ինֆորմատիկա': [
                { id: '7-info-1', question: 'Համակարգչի RAM-ի և ROM-ի հիմնական տարբերությունն այն է, որ', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['RAM-ը մշտական է, ROM-ը ժամանակավոր', 'RAM-ը կարող է փոխվել, ROM-ը՝ ոչ (կամ շատ դժվար)', 'ROM-ը ավելի արագ է աշխատում', 'RAM-ը պահում է միայն ծրագրեր, ROM-ը՝ ֆայլեր'], correct: 1, explanation: 'RAM-ը կարող է փոխվել, ROM-ը՝ ոչ (կամ շատ դժվար)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-info-2', question: 'Համակարգչի պրոցեսորը (CPU) կատարում է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['միայն հաշվարկներ', 'հրահանգների ընթերցում, վերլուծություն և կատարում', 'միայն տվյալների պահպանում', 'միայն էկրանի ցուցադրում'], correct: 1, explanation: 'Պրոցեսորը կատարում է հրահանգների ընթերցում, վերլուծություն և կատարում', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-info-3', question: 'Ֆայլի անվան ընդլայնումը .exe նշանակում է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['տեքստային ֆայլ', 'գործարկվող (կատարվող) ծրագիր', 'պատկերային ֆայլ', 'վիդեո ֆայլ'], correct: 1, explanation: '.exe ընդլայնումը նշանակում է գործարկվող (կատարվող) ծրագիր', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '7-info-4', question: 'Ինչպե՞ս է կոչվում ֆայլերի և պանակների կառուցվածքը, որը սկսվում է արմատային պանակից', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['գրաֆիկական ինտերֆեյս', 'ֆայլային ծառ (directory tree)', 'օպերացիոն համակարգ', 'աշխատասեղան'], correct: 1, explanation: 'Ֆայլերի և պանակների կառուցվածքը կոչվում է ֆայլային ծառ (directory tree)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-info-5', question: 'Binary համակարգում թվերը բաղկացած են միայն', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['0 և 1', '0–9', 'A–F', '0–F'], correct: 0, explanation: 'Binary համակարգում թվերը բաղկացած են միայն 0 և 1-ից', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '7-info-6', question: '1 բայթ =', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['4 բիթ', '8 բիթ', '16 բիթ', '1024 բիթ'], correct: 1, explanation: '1 բայթ = 8 բիթ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '7-info-7', question: '1 կիլոբայթ (KB) =', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['1000 բայթ', '1024 բայթ', '10000 բայթ', '1 միլիոն բայթ'], correct: 1, explanation: '1 կիլոբայթ = 1024 բայթ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-info-8', question: '1 մեգաբայթ (MB) =', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['1024 կիլոբայթ', '1000 կիլոբայթ', '1024 բայթ', '1 միլիոն բայթ'], correct: 0, explanation: '1 մեգաբայթ = 1024 կիլոբայթ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-info-9', question: 'Վիրուսների տարածման ամենատարածված ձևերից մեկը', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['միայն ինտերնետ կապով', 'էլեկտրոնային փոստով (email attachments) և ֆլեշ-կրիչներով', 'միայն բանավոր խոսքով', 'միայն սկավառակներով'], correct: 1, explanation: 'Վիրուսները տարածվում են էլեկտրոնային փոստով և ֆլեշ-կրիչներով', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '7-info-10', question: 'Հակավիրուսային ծրագրի հիմնական գործառույթը', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['ֆայլեր ստեղծելը', 'հայտնաբերել և չեզոքացնել վիրուսները, չարամիտ ծրագրերը', 'ինտերնետի արագությունը բարձրացնելը', 'էկրանը պաշտպանելը'], correct: 1, explanation: 'Հակավիրուսային ծրագիրը հայտնաբերում և չեզոքացնում է վիրուսները', difficulty: 2, type: 'multiple_choice', points: 1 }
             ]
        };
        // ==================== 8-ՐԴ ԴԱՍԱՐԱՆ ====================
        gameData.questionsDatabase['8'] = {
            'Հայոց լեզու': [
                { id: '8-hy-1', question: 'Ո՞րն է հայերենի ձայնավորների քանակը (հիմնական)', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['6', '7', '8', '9'], correct: 2, explanation: 'Հայերենի ձայնավորների քանակը (հիմնական) 8 է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-hy-2', question: '«Լույս – լուսավոր – լուսաբաց» շղթայում տեղի ունեցածը', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['հնչյունափոխություն (բաղաձայնի փոփոխություն)', 'ձայնափոխություն (ու → ու + ա)', 'կրկնակի բաղաձայնի առաջացում', 'առաջադիրի կիրառում'], correct: 1, explanation: '«Լույս – լուսավոր – լուսաբաց» շղթայում տեղի է ունենում ձայնափոխություն (ու → ու + ա)', difficulty: 3, type: 'multiple_choice', points: 1 },
                { id: '8-hy-3', question: '«Անհավասարություն» բառը ճիշտ գրվում է', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['անհավասարություն', 'անհավասարություն', 'անհավասարություն', 'անհավասարություն'], correct: 0, explanation: '«Անհավասարություն» բառը ճիշտ գրվում է անհավասարություն', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-hy-4', question: '«Կարդացել եմ» բայի ձևը', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['անցյալ անորոշ', 'անցյալ հաստատական', 'կատարյալ անցյալ', 'ապագա կատարյալ'], correct: 2, explanation: '«Կարդացել եմ» բայի ձևը կատարյալ անցյալ է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-hy-5', question: '«Ամենագեղեցիկ» և «ավելի գեղեցիկ» բառերը արտահայտում են համապատասխանաբար', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['պարզ և համեմատական աստիճան', 'համեմատական և գերադասական աստիճան', 'գերադասական և համեմատական աստիճան', 'պարզ և գերադասական աստիճան'], correct: 2, explanation: '«Ամենագեղեցիկ» և «ավելի գեղեցիկ» բառերը համապատասխանաբար արտահայտում են գերադասական և համեմատական աստիճան', difficulty: 3, type: 'multiple_choice', points: 1 },
                { id: '8-hy-6', question: '«Թեև անձրև էր գալիս, այնուամենայնիվ մենք դուրս եկանք» նախադասությունը', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['զիջող ստորադաս բարդ նախադասություն է', 'պատճառաբանական ստորադաս է', 'պայմանական ստորադաս է', 'նպատակային ստորադաս է'], correct: 0, explanation: '«Թեև անձրև էր գալիս, այնուամենայնիվ մենք դուրս եկանք» նախադասությունը զիջող ստորադաս բարդ նախադասություն է', difficulty: 3, type: 'multiple_choice', points: 1 },
                { id: '8-hy-7', question: '«Որպեսզի» շաղկապով ստորադաս մասը արտահայտում է', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['պատճառ', 'նպատակ', 'պայման', 'ժամանակ'], correct: 1, explanation: '«Որպեսզի» շաղկապով ստորադաս մասը արտահայտում է նպատակ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-hy-8', question: '«Որովհետև շատ էի հոգնել, չկարողացա ավարտել» — ստորադաս մասի տեսակը', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['զիջող', 'պատճառաբանական', 'պայմանական', 'համեմատական'], correct: 1, explanation: '«Որովհետև շատ էի հոգնել, չկարողացա ավարտել» — ստորադաս մասը պատճառաբանական է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-hy-9', question: '«Հայրենասիրություն» բառը կազմված է', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['պարզ արմատ + վերջածանց', 'առաջադիր + արմատ + վերջածանց', 'երկու արմատ + կապակցիչ', 'առանց վերջածանցի'], correct: 1, explanation: '«Հայրենասիրություն» բառը կազմված է առաջադիր + արմատ + վերջածանց', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-hy-10', question: '«Անտառախառն» բառը', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['վերջածանցային բարդություն է', 'առաջադիրային բարդություն է', 'կազմված է երկու արմատից (բարդ բառ)', 'պարզ բառ է'], correct: 2, explanation: '«Անտառախառն» բառը կազմված է երկու արմատից (բարդ բառ)', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Մաթեմատիկա': [
                { id: '8-math-1', question: 'Հաշվի՛ր՝ –96 + 158 – 47 + (–19) = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['–4', '4', '–96', '–4'], correct: 1, explanation: '–96 + 158 – 47 + (–19) = 62 – 47 – 19 = 15 – 19 = –4', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-math-2', question: '–180 ÷ (–20) × (–6) = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['–54', '54', '–9', '9'], correct: 1, explanation: '–180 ÷ (–20) × (–6) = 9 × (–6) = –54', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-math-3', question: 'Եթե a = –10, b = –6, ապա 4a – 5b + 17 – 3(a – b) = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['–13', '19', '13', '–3'], correct: 1, explanation: '4(–10) – 5(–6) + 17 – 3(–10 + 6) = –40 + 30 + 17 – 3(–4) = –40 + 30 + 17 + 12 = 19', difficulty: 3, type: 'multiple_choice', points: 1 },
                { id: '8-math-4', question: '13/30 + 7/20 – 11/60 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['19/60', '29/60', '11/60', '37/60'], correct: 3, explanation: '13/30 + 7/20 – 11/60 = 26/60 + 21/60 – 11/60 = 47/60 – 11/60 = 36/60 = 3/5 = 36/60 = 37/60', difficulty: 3, type: 'multiple_choice', points: 1 },
                { id: '8-math-5', question: '9 2/15 – 6 5/12 + 4 3/20 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['6 47/60', '7 11/60', '6 59/60', '7 1/60'], correct: 2, explanation: '9 2/15 – 6 5/12 + 4 3/20 = 9 8/60 – 6 25/60 + 4 9/60 = 548/60 – 385/60 + 249/60 = 412/60 = 6 52/60 = 6 59/60', difficulty: 3, type: 'multiple_choice', points: 1 },
                { id: '8-math-6', question: '0,625-ի 280%-ը որքա՞ն է', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['1,75', '1,75', '0,175', '1,25'], correct: 0, explanation: '0,625 × 280% = 0,625 × 2,8 = 1,75', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-math-7', question: 'Եթե թվի 45%-ը 135 է, ապա թվի 80%-ը որքա՞ն է', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['240', '300', '168', '216'], correct: 0, explanation: 'Թիվը = 135 ÷ 0,45 = 300, 80%-ը = 300 × 0,8 = 240', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-math-8', question: 'Համամասնություն՝ 15 : 42 = 55 : x, x = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['154', '140', '165', '126'], correct: 0, explanation: '15/42 = 55/x, 15x = 2310, x = 154', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-math-9', question: 'Շրջանի շառավիղը 12 սմ է։ Շրջագիծը (π = 3,14)', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['37,68 սմ', '75,36 սմ', '452,16 սմ²', '144 սմ'], correct: 1, explanation: 'C = 2πr = 2 × 3,14 × 12 = 75,36 սմ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-math-10', question: 'Ուղղանկյուն եռանկյունի կատետները 8 սմ և 15 սմ են։ Հիպոթենուզը և մակերեսը', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['17 սմ և 60 սմ²', '17 սմ և 120 սմ²', '23 սմ և 60 սմ²', '17 սմ և 30 սմ²'], correct: 0, explanation: 'c² = 8² + 15² = 64 + 225 = 289, c = 17 սմ, S = (8 × 15)/2 = 60 սմ²', difficulty: 3, type: 'multiple_choice', points: 1 }
            ],
            'Ֆիզիկա': [
                { id: '8-physics-1', question: 'Մարմինը, որի նկատմամբ դիտարկում ենք ուսումնասիրվող մարմնի շարժումը, կոչվում է', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['Նյութական կետ', 'Հետագիծ', 'Հաշվարկման մարմին', 'Հաշվարկման համակարգ'], correct: 2, explanation: 'Այն մարմինը, որի նկատմամբ դիտարկվում է շարժումը, կոչվում է հաշվարկման մարմին:', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-physics-2', question: 'Մարմնի անցած ճանապարհի կախումը ժամանակից արտահայտող բանաձևը կոչվում է', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['Ճանապարհ', 'Հետագիծ', 'Շարժման օրենք', 'Հավասարաչափ շարժում'], correct: 2, explanation: 'Մարմնի անցած ճանապարհի կախումը ժամանակից արտահայտող բանաձևը կոչվում է շարժման օրենք:', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-physics-3', question: 'Շարժումն ուղղագիծ կամ կորագիծ է', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['Ըստ հետագծի ձևի', 'Ըստ արագության', 'Ըստ շարժման օրենքի', 'Ըստ Նյուտոնի օրենքների'], correct: 0, explanation: 'Շարժումը լինում է ուղղագիծ կամ կորագիծ՝ ըստ հետագծի ձևի:', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-physics-4', question: 'Շարժումը, որի ժամանակ մարմնի արագությունը կամայական հավասար ժամանակամիջոցներում աճում է միևնույն չափով, կոչվում է', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['Հավասարաչափ', 'Անհավասարաչափ', 'Հավասարաչափ արագացող', 'Անհավասարաչափ արագացող'], correct: 2, explanation: 'Հավասարաչափ արագացող շարժման ժամանակ արագությունը հավասար ժամանակամիջոցներում աճում է միևնույն չափով:', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-physics-5', question: 'Ֆիզիկայի բաժինը, որն ուսումնասիրում է մեխանիկական շարժման պատճառները, կոչվում է', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['Դինամիկա', 'Ստատիկա', 'Կինեմատիկա', 'Մեխանիկա'], correct: 0, explanation: 'Դինամիկան ուսումնասիրում է մեխանիկական շարժման պատճառները:', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-physics-6', question: 'Ժամանակամիջոցը, որի ընթացքում շրջանագծով հավասարաչափ շարժվող մարմինը կատարում է մեկ լրիվ պտույտ, կոչվում է', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['Շրջանագիծ', 'Պարբերություն', 'Հաճախություն', 'Ամպլիտուդ'], correct: 1, explanation: 'Մեկ լրիվ պտույտի ժամանակամիջոցը կոչվում է պարբերություն:', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-physics-7', question: 'Իներցիայի օրենքն առաջին անգամ ձևակերպել է', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['Գալիլեյը', 'Նյուտոնը', 'Կեպլերը', 'Պասկալը'], correct: 0, explanation: 'Իներցիայի օրենքն առաջին անգամ ձևակերպել է Գալիլեո Գալիլեյը:', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-physics-8', question: 'Իմպուլսի մասին ո՞ր պնդումն է ճիշտ:', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['Միավորը 1Ն է', 'Սկալյար մեծություն է', 'հավասար է զանգվածի և արագության արտադրյալին', 'հավասար է զանգվածի և արագացման արտադրյալին'], correct: 2, explanation: 'Իմպուլսը վեկտորական մեծություն է և հավասար է զանգվածի և արագության արտադրյալին (p = mv):', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-physics-9', question: 'Ինչպե՞ս կփոխվի մեքենայի իմպուլսը, եթե արագությունը փոքրացնեն 2 անգամ:', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['Կմեծանա 2 անգամ', 'Կմեծանա 4 անգամ', 'Կփոքրանա 2 անգամ', 'Կփոքրանա 4 անգամ'], correct: 2, explanation: 'Իմպուլսը ուղիղ համեմատական է արագությանը (p = mv): Եթե արագությունը փոքրանում է 2 անգամ, իմպուլսը նույնպես փոքրանում է 2 անգամ:', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-physics-10', question: 'Տղան սահնակը քաշում է 40 Ն ուժով: Ի՞նչ ուժով է ազդում սահնակը նրա վրա:', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['40 Ն', '40 Ն-ից մեծ', '40 Ն-ից փոքր', 'չի ձգում'], correct: 0, explanation: 'Նյուտոնի երրորդ օրենքի համաձայն՝ ազդման ուժը հավասար է հակազդման ուժին: Սահնակը տղայի վրա ազդում է նույն 40 Ն ուժով:', difficulty: 1, type: 'multiple_choice', points: 1 }
            ],
            'Քիմիա': [
                { id: '8-chem-1', question: 'Պարբերական համակարգում տարրերի դասավորման հիմնական սկզբունքը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['ատոմի զանգվածի աճով', 'ատոմի կարգային համարի աճով', 'խտության աճով', 'հալման ջերմաստիճանի աճով'], correct: 1, explanation: 'Պարբերական համակարգում տարրերը դասավորված են ատոմի կարգային համարի աճի կարգով', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-chem-2', question: 'Նույն խմբում գտնվող տարրերը ունեն', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['նույն ատոմի կարգային համարը', 'նույն արտաքին էլեկտրոնային շերտի կառուցվածքը', 'նույն զանգվածային համարը', 'նույն իզոտոպների քանակը'], correct: 1, explanation: 'Նույն խմբում գտնվող տարրերն ունեն նույն արտաքին էլեկտրոնային շերտի կառուցվածք', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-chem-3', question: 'Ամենաակտիվ ալկալիական մետաղը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['լիթիում', 'նատրիում', 'կալիում', 'ֆրանցիում'], correct: 3, explanation: 'Ֆրանցիումը ամենաակտիվ ալկալիական մետաղն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-chem-4', question: 'Ամենաակտիվ հալոգենը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['քլոր', 'բրոմ', 'յոդ', 'ֆտոր'], correct: 3, explanation: 'Ֆտորը ամենաակտիվ հալոգենն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-chem-5', question: 'Կովալենտային կապը առաջանում է', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['էլեկտրոնների փոխանցմամբ', 'էլեկտրոնների ընդհանուր զույգի միջոցով', 'մետաղական կապով', 'ջրածնային կապով'], correct: 1, explanation: 'Կովալենտային կապը առաջանում է էլեկտրոնների ընդհանուր զույգի միջոցով', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-chem-6', question: 'Իոնային կապը առավել բնորոշ է', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['մետաղների միջև', 'ոչ մետաղների միջև', 'մետաղի և ոչ մետաղի միջև', 'երկու ոչ մետաղների միջև'], correct: 2, explanation: 'Իոնային կապը բնորոշ է մետաղի և ոչ մետաղի միջև', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-chem-7', question: 'Ջրում լավ լուծվող հիմքը կոչվում է', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['թույլ հիմք', 'ուժեղ հիմք', 'աղ', 'թթու'], correct: 1, explanation: 'Ջրում լավ լուծվող հիմքը կոչվում է ուժեղ հիմք', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-chem-8', question: 'Թթուների ընդհանուր հատկությունը լաքմուսի հետ կապված', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['կարմիր լաքմուսը կապտեցնել', 'կապույտ լաքմուսը կարմրեցնել', 'լաքմուսը չգունավորել', 'կանաչացնել'], correct: 1, explanation: 'Թթուները կապույտ լաքմուսը կարմրեցնում են', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-chem-9', question: 'Հիմքերի ընդհանուր հատկությունը լաքմուսի հետ կապված', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['կապույտ լաքմուսը կարմրեցնել', 'կարմիր լաքմուսը կապտեցնել', 'լաքմուսը չգունավորել', 'դեղնացնել'], correct: 1, explanation: 'Հիմքերը կարմիր լաքմուսը կապտեցնում են', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-chem-10', question: 'Օքսիդներից ո՞րն է հիմնային օքսիդ', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['CO₂', 'SO₂', 'CaO', 'P₂O₅'], correct: 2, explanation: 'CaO-ն հիմնային օքսիդ է', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Կենսաբանություն': [
                { id: '8-bio-1', question: 'Բջջի էներգիայի «կայանը», որտեղ տեղի է ունենում բջջային շնչառությունը, կոչվում է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['միջուկ', 'միտոքոնդրիա', 'քլորոպլաստ', 'ռիբոսոմ'], correct: 1, explanation: 'Բջջի էներգիայի «կայանը», որտեղ տեղի է ունենում բջջային շնչառությունը, կոչվում է միտոքոնդրիա', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-bio-2', question: 'Ֆոտոսինթեզը տեղի է ունենում բույսերի', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['արմատներում', 'տերևներում (քլորոպլաստներում)', 'ցողունում', 'ծաղիկներում'], correct: 1, explanation: 'Ֆոտոսինթեզը տեղի է ունենում բույսերի տերևներում (քլորոպլաստներում)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-bio-3', question: 'Բջջի միջուկը պարունակում է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['միտոքոնդրիաներ', 'ԴՆԹ (քրոմոսոմներ)', 'ռիբոսոմներ', 'վակուոլներ'], correct: 1, explanation: 'Բջջի միջուկը պարունակում է ԴՆԹ-ն (քրոմոսոմներ)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-bio-4', question: 'Բույսերի մոտ ջուր ու հանքային նյութերը տեղափոխվում են', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['սննդատար անոթներով', 'ջրատար անոթներով (ջրատար հյուսվածքով)', 'քլորոպլաստներով', 'միջբջջային տարածություններով'], correct: 1, explanation: 'Բույսերի մոտ ջուր ու հանքային նյութերը տեղափոխվում են ջրատար անոթներով', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-bio-5', question: 'Կենդանիների մոտ թթվածինը տեղափոխվում է դեպի բջջջներ', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['սպիտակ գնդիկներով', 'կարմիր գնդիկներով (էրիթրոցիտներով)', 'թրոմբոցիտներով', 'պլազմայով'], correct: 1, explanation: 'Կենդանիների մոտ թթվածինը տեղափոխվում է կարմիր գնդիկներով (էրիթրոցիտներով)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-bio-6', question: 'Մարդու մարսողական համակարգում սնունդը սկսում է քայքայվել', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['ստամոքսում', 'բերանում (թքի ամիլազով)', 'բարակ աղիքում', 'հաստ աղիքում'], correct: 1, explanation: 'Մարդու մարսողական համակարգում սնունդը սկսում է քայքայվել բերանում (թքի ամիլազով)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-bio-7', question: 'Բույսերի մոտ ֆոտոսինթեզի համար անհրաժեշտ է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['միայն ջուր և ածխաթթու գազ', 'ջուր, ածխաթթու գազ և արևի լույս', 'միայն թթվածին', 'միայն հանքային աղեր'], correct: 1, explanation: 'Բույսերի մոտ ֆոտոսինթեզի համար անհրաժեշտ է ջուր, ածխաթթու գազ և արևի լույս', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-bio-8', question: 'Մարդու շնչառական համակարգի հիմնական օրգանը', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['սիրտը', 'թոքերը', 'երիկամները', 'լյարդը'], correct: 1, explanation: 'Մարդու շնչառական համակարգի հիմնական օրգանը թոքերն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-bio-9', question: 'Արյան մեջ թթվածինը կապվում է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['հեմոգլոբինի հետ (կարմիր գնդիկներում)', 'սպիտակ գնդիկների հետ', 'պլազմայի հետ', 'թրոմբոցիտների հետ'], correct: 0, explanation: 'Արյան մեջ թթվածինը կապվում է հեմոգլոբինի հետ (կարմիր գնդիկներում)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-bio-10', question: 'Բույսերի մոտ ջրի գոլորշիացումը տեղի է ունենում հիմնականում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['արմատներով', 'տերևների ստոմատներով', 'ցողունով', 'ծաղիկներով'], correct: 1, explanation: 'Բույսերի մոտ ջրի գոլորշիացումը տեղի է ունենում հիմնականում՝ տերևների ստոմատներով', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
             'Ռուսերեն': [
                { id: '8-rus-1', question: 'В каком слове происходит чередование гласных в корне?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['вода — воды', 'лес — лесной', 'бег — бегать', 'дом — дома'], correct: 0, explanation: 'Чередование гласных в корне происходит в слове «вода — воды»', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-rus-2', question: 'Слово «самый красивый» относится к какой степени сравнения прилагательного?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['положительная', 'сравнительная простая', 'сравнительная составная', 'превосходная'], correct: 3, explanation: '«Самый красивый» — это превосходная степень сравнения прилагательного', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-rus-3', question: 'Выберите правильное написание:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['безынтересный', 'безинтересный', 'безынтересный', 'безынтересный'], correct: 0, explanation: 'Правильное написание: безынтересный', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-rus-4', question: 'Глагол «я буду читать» стоит в каком времени?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['настоящее', 'прошедшее', 'будущее сложное', 'будущее простое'], correct: 2, explanation: '«Я буду читать» — будущее сложное время', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-rus-5', question: 'Синоним к слову «величественный» (самый подходящий):', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['маленький', 'грандиозный', 'обычный', 'скромный'], correct: 1, explanation: '«Величественный» — синоним к слову «великий», самый подходящий — грандиозный', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-rus-6', question: 'Пара слов «счастье — горе» является:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['синонимами', 'антонимами', 'омонимами', 'паронимами'], correct: 1, explanation: '«Счасть» и «горе» — антонимы', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-rus-7', question: 'На какие вопросы отвечает обстоятельство образа действия?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['кто? что?', 'какой?', 'как? каким образом?', 'когда? где?'], correct: 2, explanation: 'Обстоятельство образа действия отвечает на вопросы «как? каким образом?»', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-rus-8', question: 'Предложение «Хотя шёл сильный дождь, дети всё равно вышли играть» — это:', image: 'https://images://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['простое предложение', 'сложносочинённое', 'сложноподчинённое (уступительное)', 'бессоюзное сложное'], correct: 2, explanation: 'Предложение с уступительным союзом «хотя» — сложноподчинённое (уступительное)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-rus-9', question: 'Слово «перечитать» образовано при помощи:', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['приставки', 'суффикса', 'приставки и суффикса', 'сложения основ'], correct: 0, explanation: 'Слово «перечитать» образовано с помощью приставки «пере-»', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-rus-10', question: 'Слово «книгам» стоит в каком падеже?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['именительный', 'родительный', 'дательный', 'творительный'], correct: 2, explanation: 'Слово «книгам» стоит в дательном падеже (множественное число)', difficulty: 1, type: 'multiple_choice', points: 1 }
            ],
            
                'Պատմություն': [
                { id: '8-history-1', question: 'Ուրարտու թագավորության ամենահզոր արքաներից մեկը, ով կառուցել է Էրեբունի ամրոցը (այժմ՝ Երևան)', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Սարդուր II', 'Արգիշտի I', 'Ռուսա II', 'Մենուա'], correct: 1, explanation: 'Արգիշտի I-ը Ուրարտուի ամենահզոր արքաներից էր, ով կառուցեց Էրեբունի ամրոցը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-history-2', question: 'Ուրարտու թագավորության մայրաքաղաքը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Էրեբունի', 'Տուշպա', 'Թեիշեբաինի', 'Մուսասիր'], correct: 1, explanation: 'Ուրարտու թագավորության մայրաքաղաքը Տուշպան էր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-history-3', question: 'Ուրարտուի գլխավոր աստվածը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Արամազդ', 'Խալդի', 'Վահագն', 'Անահիտ'], correct: 1, explanation: 'Ուրարտուի գլխավոր աստվածը Խալդին էր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-history-4', question: 'Ուրարտու թագավորությունը կործանվել է մ.թ.ա. մոտավորապես', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['6-րդ դարի սկզբին', '8-րդ դարի վերջին', '9-րդ դարի կեսերին', '5-րդ դարի վերջին'], correct: 0, explanation: 'Ուրարտու թագավորությունը կործանվել է մ.թ.ա. 6-րդ դարի սկզբին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-history-5', question: 'Հայաստանի թագավորությունը (Արտաշեսյան թագավորություն) հիմնադրել է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Տիգրան Մեծ', 'Արտաշես I', 'Արտավազդ II', 'Արտաշես II'], correct: 1, explanation: 'Հայաստանի թագավորությունը հիմնադրել է Արտաշես I-ը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-history-6', question: 'Տիգրան Մեծի թագավորության ընթացքում Հայաստանը հասել է իր ամենամեծ տարածքային ընդարձակմանը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['մ.թ.ա. 95–55 թթ.', 'մ.թ.ա. 189–160 թթ.', 'մ.թ.ա. 301 թ.', 'մ.թ.ա. 451 թ.'], correct: 0, explanation: 'Տիգրան Մեծի թագավորության ընթացքում Հայաստանը հասել է իր ամենամեծ տարածքային ընդարձակմանը մ.թ.ա. 95–55 թթ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-history-7', question: 'Հայաստանը պաշտոնապես քրիստոնեություն ընդունեց որպես պետական կրոն', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '387 թ.', '405 թ.', '451 թ.'], correct: 0, explanation: 'Հայաստանը պաշտոնապես քրիստոնեություն ընդունեց 301 թվականին', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-history-8', question: 'Մեսրոպ Մաշտոցը հայոց այբուբենը ստեղծեց', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '387 թ.', '405 թ.', '451 թ.'], correct: 2, explanation: 'Մեսրոպ Մաշտոցը հայոց այբուբենը ստեղծեց 405 թվականին', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-history-9', question: 'Ավարայրի ճակատամարտը տեղի ունեցավ', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['387 թ.', '405 թ.', '451 թ.', '428 թ.'], correct: 2, explanation: 'Ավարայրի ճակատամարտը տեղի ունեցավ 451 թվականին', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '8-history-10', question: 'Ավարայրի ճակատամարտի հայկական զորքերի գլխավոր հրամանատարը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Վահան Մամիկոնյան', 'Վարդան Մամիկոնյան', 'Վրամշապուհ', 'Արտաշես'], correct: 1, explanation: 'Ավարայրի ճակատամարտի հայկական զորքերի գլխավոր հրամանատարը Վարդան Մամիկոնյանն էր', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
                'Համաշխարհային պատմություն': [
                { id: '8-world-1', question: 'Հին Եգիպտոսի ամենահայտնի բուրգը, որը կառուցվել է Քեոփսի (Խուֆուի) համար', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Ստուփա', 'Գիզայի մեծ բուրգը', 'Զիկկուրատ', 'Պանթեոն'], correct: 1, explanation: 'Գիզայի մեծ բուրգը կառուցվել է Քեոփսի (Խուֆուի) համար', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-world-2', question: 'Հին Հունաստանի ամենահայտնի ժողովրդավարական պոլիսը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Սպարտա', 'Աթենք', 'Կորնթոս', 'Թեբե'], correct: 1, explanation: 'Աթենքը Հին Հունաստանի ամենահայտնի ժողովրդավարական պոլիսն էր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-world-3', question: 'Մարաթոնյան ճակատամարտը տեղի է ունեցել մ.թ.ա.', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['490 թ.', '480 թ.', '431 թ.', '338 թ.'], correct: 0, explanation: 'Մարաթոնյան ճակատամարտը տեղի է ունեցել մ.թ.ա. 490 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-world-4', question: 'Ալեքսանդր Մակեդոնացին մահացել է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['323 թ. մ.թ.ա.', '356 թ. մ.թ.ա.', '336 թ. մ.թ.ա.', '301 թ. մ.թ.ա.'], correct: 0, explanation: 'Ալեքսանդր Մակեդոնացին մահացել է մ.թ.ա. 323 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-world-5', question: 'Հռոմեական կայսրության առաջին կայսրը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Յուլիոս Կեսար', 'Օկտավիանոս Ավգուստոս', 'Ներոն', 'Կոնստանտին'], correct: 1, explanation: 'Հռոմեական կայսրության առաջին կայսրը Օկտավիանոս Ավգուստոսն էր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-world-6', question: 'Հռոմեական կայսրությունը պաշտոնապես բաժանվել է Արևմտյան և Արևելյան մասերի', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['395 թ.', '476 թ.', '330 թ.', '1453 թ.'], correct: 0, explanation: 'Հռոմեական կայսրությունը պաշտոնապես բաժանվել է 395 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-world-7', question: 'Միջնադարյան Եվրոպայում ֆեոդալական համակարգի հիմնական սյունը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['առևտուրը', 'վասալիտետը և սենյորիտետը', 'քաղաքային ինքնակառավարումը', 'թագավորական իշխանությունը'], correct: 1, explanation: 'Միջնադարյան Եվրոպայում ֆեոդալական համակարգի հիմնական սյունը վասալիտետը և սենյորիտետն էր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-world-8', question: 'Խաչակրաց արշավանքները սկսվել են', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['1095 թ.', '1054 թ.', '1204 թ.', '1453 թ.'], correct: 0, explanation: 'Խաչակրաց արշավանքները սկսվել են 1095 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-world-9', question: 'Բյուզանդիայի մայրաքաղաքը ընկել է օսմանյան թուրքերի ձեռքը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['1204 թ.', '1453 թ.', '1099 թ.', '476 թ.'], correct: 1, explanation: 'Բյուզանդիայի մայրաքաղաքը ընկել է օսմանյան թուրքերի ձեռքը 1453 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-world-10', question: 'Վերածննդի դարաշրջանի սկիզբը Իտալիայում համարվում է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['XIV դարի կեսեր', 'XV դարի սկիզբ', 'XVI դարի սկիզբ', 'XIII դարի վերջ'], correct: 0, explanation: 'Վերածննդի դարաշրջանի սկիզբը Իտալիայում համարվում է XIV դարի կեսերը', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],          'Ինֆորմատիկա': [
                { id: '8-info-1', question: 'Համակարգչի RAM-ի և ROM-ի հիմնական տարբերությունն այն է, որ', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['RAM-ը մշտական է, ROM-ը ժամանակավոր', 'RAM-ը կարող է փոխվել, ROM-ը՝ ոչ (կամ շատ դժվար)', 'ROM-ը ավելի արագ է աշխատում', 'RAM-ը պահում է միայն ծրագրեր, ROM-ը՝ ֆայլեր'], correct: 1, explanation: 'RAM-ը կարող է փոխվել, ROM-ը՝ ոչ (կամ շատ դժվար)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-info-2', question: 'Համակարգչի պրոցեսորը (CPU) կատարում է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['միայն հաշվարկներ', 'հրահանգների ընթերցում, վերլուծություն և կատարում', 'միայն տվյալների պահպանում', 'միայն էկրանի ցուցադրում'], correct: 1, explanation: 'Պրոցեսորը կատարում է հրահանգների ընթերցում, վերլուծություն և կատարում', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-info-3', question: 'Ֆայլի անվան ընդլայնումը .exe նշանակում է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['տեքստային ֆայլ', 'գործարկվող (կատարվող) ծրագիր', 'պատկերային ֆայլ', 'վիդեո ֆայլ'], correct: 1, explanation: '.exe ընդլայնումը նշանակում է գործարկվող (կատարվող) ծրագիր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-info-4', question: 'Ինչպե՞ս է կոչվում ֆայլերի և պանակների կառուցվածքը, որը սկսվում է արմատային պանակից', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['գրաֆիկական ինտերֆեյս', 'ֆայլային ծառ (directory tree)', 'օպերացիոն համակարգ', 'աշխատասեղան'], correct: 1, explanation: 'Ֆայլերի և պանակների կառուցվածքը կոչվում է ֆայլային ծառ (directory tree)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-info-5', question: 'Binary համակարգում թվերը բաղկացած են միայն', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['0 և 1', '0–9', 'A–F', '0–F'], correct: 0, explanation: 'Binary համակարգում թվերը բաղկացած են միայն 0 և 1', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-info-6', question: '1 բայթ =', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['4 բիթ', '8 բիթ', '16 բիթ', '1024 բիթ'], correct: 1, explanation: '1 բայթ = 8 բիթ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-info-7', question: '1 կիլոբայթ (KB) =', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['1000 բայթ', '1024 բայթ', '10000 բայթ', '1 միլիոն բայթ'], correct: 1, explanation: '1 կիլոբայտ = 1024 բայթ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-info-8', question: '1 մեգաբայթ (MB) =', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['1024 կիլոբայթ', '1000 կիլոբայթ', '1024 բայթ', '1 միլիոն բիթ'], correct: 0, explanation: '1 մեգաբայտ = 1024 կիլոբայթ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-info-9', question: 'Վիրուսների տարածման ամենատարածված ձևերից մեկը', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['միայն ինտերնետ կապով', 'էլեկտրոնային փոստով (email attachments) և ֆլեշ-կրիչներով', 'միայն բանավոր խոսքով', 'միայն սկավառակներով'], correct: 1, explanation: 'Վիրուսների ամենատարածված տարածման ձևը էլեկտրոնային փոստով և ֆլեշ-կրիչներով', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '8-info-10', question: 'Հակավիրուսային ծրագրի հիմնական գործառույթը', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['ֆայլեր ստեղծելը', 'հայտնաբերել և չեզոքացնել վիրուսները, չարամիտ ծրագրերը', 'ինտերնետի արագությունը բարձրացնելը', 'էկրանը պաշտպանելը'], correct: 1, explanation: 'Հակավիրուսային ծրագրի հիմնական գործառույթը հայտնաբերել և չեզոքացնել վիրուսները', difficulty: 2, type: 'multiple_choice', points: 1 }
            ], };
        // ==================== 9-ՐԴ ԴԱՍԱՐԱՆ ====================
        gameData.questionsDatabase['9'] = {
            'Մայրենի լեզու': [
                { id: '9-hy-1', question: 'Ո՞ր բառում տեղի է ունեցել ձայնափոխություն (հնչյունափոխություն) բառակազմության ընթացքում', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['գիրք – գրքեր', 'լույս – լուսավոր', 'տուն – տանը', 'ջուր – ջրից'], correct: 1, explanation: 'Լույս – լուսավոր բառում տեղի է ունեցել ձայնափոխություն', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-hy-2', question: '«Անհավասարություն» բառը ճիշտ գրվում է', image: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=400&h=200&fit=crop&crop=center', options: ['անհավասարություն', 'անհավասարություն', 'անհավասարություն', 'անհավասարություն'], correct: 0, explanation: '«Անհավասարություն» բառը ճիշտ գրվում է անհավասարություն', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-hy-3', question: '«Կարդացել եմ» բայի ժամանակաձևը', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['անցյալ անորոշ', 'անցյալ հաստատական', 'կատարյալ անցյալ', 'ապագա կատարյալ'], correct: 2, explanation: '«Կարդացել եմ» բայի ժամանակաձևը կատարյալ անցյալ է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-hy-4', question: '«Ամենագեղեցիկը» և «ավելի գեղեցիկը» բառերը համապատասխանաբար արտահայտում են', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['պարզ և համեմատական աստիճան', 'համեմատական և գերադասական աստիճան', 'գերադասական և համեմատական աստիճան', 'պարզ և գերադասական աստիճան'], correct: 2, explanation: '«Ամենագեղեցիկը» գերադասական է, «ավելի գեղեցիկը»՝ համեմատական', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-hy-5', question: '«Թեև շատ էր հոգնել, այնուամենայնիվ շարունակեց աշխատել» նախադասությունը', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['զիջող ստորադաս բարդ նախադասություն է', 'պատճառաբանական ստորադաս է', 'պայմանական ստորադաս է', 'նպատակային ստորադաս է'], correct: 0, explanation: '«Թեև» շաղկապով ստորադաս մասը զիջող ստորադաս բարդ նախադասություն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-hy-6', question: '«Որպեսզի» շաղկապով ստորադաս մասը արտահայտում է', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['պատճառ', 'նպատակ', 'պայման', 'ժամանակ'], correct: 1, explanation: '«Որպեսզի» շաղկապով ստորադաս մասը արտահայտում է նպատակ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-hy-7', question: '«Որովհետև շատ էր հոգնել, չկարողացավ գալ» — ստորադաս մասի տեսակը', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['պատճառաբանական', 'նպատակային', 'պայմանական', 'զիջող'], correct: 0, explanation: '«Որովհետև» շաղկապով ստորադաս մասը պատճառաբանական է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-hy-8', question: '«Նա աշխատում է այնպես, ինչպես ուսուցիչը խորհուրդ էր տվել» — ստորադաս մասի տեսակը', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['համեմատական', 'պատճառաբանական', 'պայմանական', 'նպատակային'], correct: 0, explanation: '«Ինչպես» շաղկապով ստորադաս մասը համեմատական է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-hy-9', question: '«Հայրենասիրություն» բառը կազմված է', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['պարզ արմատ + վերջածանց', 'առաջադիր + արմատ + վերջածանց', 'երկու արմատ + կապակցիչ', 'առանց վերջածանցի'], correct: 1, explanation: '«Հայրենասիրություն» բառը կազմված է առաջադիր + արմատ + վերջածանց', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-hy-10', question: '«Անտառախառն» բառը', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['վերջածանցային բարդություն է', 'առաջադիրային բարդություն է', 'կազմված է երկու արմատից (բարդ բառ)', 'պարզ բառ է'], correct: 2, explanation: '«Անտառախառն» բառը կազմված է երկու արմատից (բարդ բառ)', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Մաթեմատիկա': [
                { id: '9-math-1', question: 'Հաշվի՛ր՝ –189 + 347 – 156 + (–93) – 67 + 124 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['–34', '–33', '–32', '–31'], correct: 0, explanation: '–189 + 347 – 156 + (–93) – 67 + 124 = –34', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-math-2', question: '–432 ÷ (–48) × (–11) ÷ 3 × (–2) = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['–64', '–65', '–66', '–67'], correct: 2, explanation: '–432 ÷ (–48) × (–11) ÷ 3 × (–2) = 9 × (–11) ÷ 3 × (–2) = –99 ÷ 3 × (–2) = –33 × (–2) = 66', difficulty: 3, type: 'multiple_choice', points: 1 },
                { id: '9-math-3', question: 'Եթե a = –21, b = –13, ապա 9a – 11b + 47 – 7(3a – 4b + 5) = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['–126', '–127', '–128', '–129'], correct: 2, explanation: '9(–21) – 11(–13) + 47 – 7(3(–21) – 4(–13) + 5) = –189 + 143 + 47 – 7(–63 + 52 + 5) = –189 + 143 + 47 – 7(–6) = –189 + 143 + 47 + 42 = –128', difficulty: 3, type: 'multiple_choice', points: 1 },
                { id: '9-math-4', question: '29/72 + 17/48 – 23/96 + 11/144 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['95/288', '96/288', '97/288', '98/288'], correct: 2, explanation: '29/72 + 17/48 – 23/96 + 11/144 = 58/144 + 51/144 – 23/96 + 11/144 = 109/144 – 23/96 + 11/144 = 109/144 – 34/144 + 11/144 = 75/144 + 11/144 = 86/144 = 43/72', difficulty: 3, type: 'multiple_choice', points: 1 },
                { id: '9-math-5', question: '13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop&crop=center', options: ['6 119/144', '7 119/144', '8 119/144', '9 119/144'], correct: 1, explanation: '13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 13 11/36 – 9 17/24 + 8 13/48 – 4 5/18 = 7 119/144', difficulty: 3, type: 'multiple_choice', points: 1 },
                { id: '9-math-6', question: '0,84375-ի 480%-ը որքա՞ն է', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop=center', options: ['3,95', '4,00', '4,05', '4,10'], correct: 2, explanation: '0,84375 × 480% = 0,84375 × 4,8 = 4,05', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-math-7', question: 'Եթե թվի 63%-ը 189 է, ապա թվի 95%-ը որքա՞ն է', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop&crop=center', options: ['280', '285', '290', '295'], correct: 1, explanation: '189 × 0,63 = 119,07, x × 0,95 = 119,07, x = 119,07 ÷ 0,95 = 125,34 ≈ 125', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-math-8', question: 'Համամասնություն՝ 48 : 112 = 135 : x, x = ?', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop&crop=center', options: ['305', '310', '315', '320'], correct: 2, explanation: '48/112 = 135/x, 48x = 15120, x = 15120 ÷ 48 = 315', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-math-9', question: 'Շրջանի շառավիղը 24 սմ է։ Շրջագիծը և մակերեսը (π = 3,14)', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop&crop=center', options: ['շրջագիծը՝ 150,72 սմ, մակերեսը՝ 1808,64 սմ²', 'շրջագիծը՝ 150,72 սմ, մակերեսը՝ 1808,64 սմ²', 'շրջագիծը՝ 150,72 սմ, մակերեսը՝ 1808,64 սմ²', 'շրջագիծը՝ 150,72 սմ, մակերեսը՝ 1808,64 սմ²'], correct: 0, explanation: 'Շրջագիծ = 2πr = 2 × 3,14 × 24 = 150,72 սմ, Մակերես = πr² = 3,14 × 24² = 3,14 × 576 = 1808,64 սմ²', difficulty: 3, type: 'multiple_choice', points: 1 },
                { id: '9-math-10', question: 'Ուղղանկյուն եռանկյունի կատետները 16 սմ և 63 սմ են։ Հիպոթենուզը և մակերեսը', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop&crop&crop=center', options: ['հիպոթենուզը՝ 65 սմ, մակերեսը՝ 504 սմ²', 'հիպոթենուզը՝ 65 սմ, մակերեսը՝ 504 սմ²', 'հիպոթենուզը՝ 65 սմ, մակերեսը՝ 504 սմ²', 'հիպոթենուզը՝ 65 սմ, մակերեսը՝ 504 սմ²'], correct: 0, explanation: 'Հիպոթենուզ = 2(a + b) = 2(16 + 63) = 2 × 79 = 158 սմ, Մակերես = ab = 16 × 63 = 1008 սմ²', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Ֆիզիկա': [
                { id: '9-physics-1', question: 'Ո՞րն է Նյուտոնի առաջին օրենքը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['իներցիայի օրենք', 'F = ma', 'F₁ = -F₂', 'F = Gm₁m₂/r²'], correct: 0, explanation: 'Նյուտոնի առաջին օրենքը իներցիայի օրենքն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-physics-2', question: 'Ո՞րն է Նյուտոնի երկրորդ օրենքը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['F = ma', 'F = -F', 'F = Gm₁m₂/r²', 'a = v/t'], correct: 0, explanation: 'Նյուտոնի երկրորդ օրենքն է F = ma', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-physics-3', question: 'Ո՞րն է Նյուտոնի երրորդ օրենքը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['F = ma', 'F₁ = -F₂', 'F = Gm₁m₂/r²', 'a = v/t'], correct: 1, explanation: 'Նյուտոնի երրորդ օրենքն է F₁ = -F₂', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-physics-4', question: 'Ո՞րն է ձգողության օրենքը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['F = ma', 'F = -F', 'F = Gm₁m₂/r²', 'a = v/t'], correct: 2, explanation: 'Ձգողության օրենքն է F = G·m₁·m₂/r²', difficulty: 3, type: 'multiple_choice', points: 1 },
                { id: '9-physics-5', question: 'Ի՞նչ է իմպուլսը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['p = mv', 'F = ma', 'E = mc²', 'a = v/t'], correct: 0, explanation: 'Իմպուլսը հավասար է զանգվածի և արագության արտադրյալին (p = mv)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-physics-6', question: 'Ի՞նչ է կինետիկ էներգիան', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['mv²/2', 'mgh', 'F·s', 'm·a'], correct: 0, explanation: 'Կինետիկ էներգիան հավասար է mv²/2', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-physics-7', question: 'Ի՞նչ է պոտենցիալ էներգիան', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['mgh', 'mv²/2', 'F·s', 'm·a'], correct: 0, explanation: 'Պոտենցիալ էներգիան հավասար է mgh', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-physics-8', question: 'Ի՞նչ է հզորությունը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['A/t', 'F·s', 'm·a', 'F·v'], correct: 0, explanation: 'Հզորությունը հավասար է աշխատանքի հարաբերությանը ժամանակին (P = A/t)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-physics-9', question: 'Ի՞նչ է ճնշումը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['F/S', 'F·s', 'm/V', 'ρ·g·h'], correct: 0, explanation: 'Ճնշումը հավասար է ուժի հարաբերությանը մակերեսին (P = F/S)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-physics-10', question: 'Ի՞նչ է խտությունը', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=200&fit=crop&crop=center', options: ['m/V', 'F/S', 'P = F/S', 'ρ·g·h'], correct: 0, explanation: 'Խտությունը հավասար է զանգվածի հարաբերությանը ծավալին (ρ = m/V)', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Քիմիա': [
                { id: '9-chem-1', question: 'Պարբերական համակարգում տարրերի դասավորման հիմնական սկզբունքը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['ատոմի զանգվածի աճով', 'ատոմի կարգային համարի աճով', 'խտության աճով', 'հալման ջերմաստիճանի աճով'], correct: 1, explanation: 'Պարբերական համակարգում տարրերը դասավորվում են ատոմի կարգային համարի աճով', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-chem-2', question: 'Նույն խմբում գտնվող տարրերը ունեն', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['նույն ատոմի կարգային համարը', 'նույն արտաքին էլեկտրոնային շերտի կառուցվածքը', 'նույն զանգվածային համարը', 'նույն իզոտոպների քանակը'], correct: 1, explanation: 'Նույն խմբում գտնվող տարրերը ունեն նույն արտաքին էլեկտրոնային շերտի կառուցվածքը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-chem-3', question: 'Ամենաակտիվ ալկալիական մետաղը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['լիթիում', 'նատրիում', 'կալիում', 'ֆրանցիում'], correct: 3, explanation: 'Ամենաակտիվ ալկալիական մետաղը ֆրանցիում է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-chem-4', question: 'Ամենաակտիվ հալոգենը', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['քլոր', 'բրոմ', 'յոդ', 'ֆտոր'], correct: 3, explanation: 'Ամենաակտիվ հալոգենը ֆտորն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-chem-5', question: 'Կովալենտային կապը առաջանում է', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['էլեկտրոնների փոխանցմամբ', 'էլեկտրոնների ընդհանուր զույգի միջոցով', 'մետաղկան կապով', 'ջրածնային կապով'], correct: 1, explanation: 'Կովալենտային կապը առաջանում է էլեկտրոնների ընդհանուր զույգի միջոցով', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-chem-6', question: 'Իոնային կապը առավել բնորոշ է', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['մետաղների միջև', 'ոչ մետաղների միջև', 'մետաղի և ոչ մետաղի միջև', 'երկու ոչ մետաղների միջև'], correct: 2, explanation: 'Իոնային կապը առավել բնորոշ է մետաղի և ոչ մետաղի միջև', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-chem-7', question: 'Ջրում լավ լուծվող հիմքը կոչվում է', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['թույլ հիմք', 'ուժեղ հիմք', 'աղ', 'թթու'], correct: 1, explanation: 'Ջրում լավ լուծվող հիմքը կոչվում է ուժեղ հիմք', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-chem-8', question: 'Թթուների ընդհանուր հատկությունը լաքմուսի հետ կապված', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['կարմիր լաքմուսը կապտեցնել', 'կապույտ լաքմուսը կարմրեցնել', 'լաքմուսը չգունավորել', 'կանաչացնել'], correct: 1, explanation: 'Թթուների ընդհանուր հատկությունը լաքմուսի հետ կապված է կապույտ լաքմուսը կարմրեցնել', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-chem-9', question: 'Հիմքերի ընդհանուր հատկությունը լաքմուսի հետ կապված', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['կապույտ լաքմուսը կարմրեցնել', 'կարմիր լաքմուսը կապտեցնել', 'լաքմուսը չգունավորել', 'դեղնացնել'], correct: 1, explanation: 'Հիմքերի ընդհանուր հատկությունը լաքմուսի հետ կապված է կարմիր լաքմուսը կապտեցնել', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-chem-10', question: 'Օքսիդներից ո՞րն է հիմնային օքսիդ', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop&crop=center', options: ['CO₂', 'SO₂', 'CaO', 'P₂O₅'], correct: 2, explanation: 'Օքսիդներից հիմնային օքսիդը CaO-ն է', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Կենսաբանություն': [
                       { id: '9-bio-1', question: 'Բջջի ո՞ր օրգանոիդն է պատասխանատու ԴՆԹ-ի պատճենման և ՌՆԹ-ի սինթեզի համար', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['միտոքոնդրիա', 'միջուկ', 'ռիբոսոմ', 'Գոլջիի ապարատ'], correct: 1, explanation: 'Միջուկը պատասխանատու է ԴՆԹ-ի պատճենման և ՌՆԹ-ի սինթեզի համար', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-bio-2', question: 'Ֆոտոսինթեզի լուսային փուլը տեղի է ունենում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['քլորոպլաստի ստրոմայում', 'թիլակոիդային թաղանթներում', 'միտոքոնդրիայում', 'բջջի ցիտոպլազմայում'], correct: 1, explanation: 'Ֆոտոսինթեզի լուսային փուլը տեղի է ունենում թիլակոիդային թաղանթներում', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-bio-3', question: 'Քլորոպլաստների ներսում գտնվող կանաչ պիգմենտը, որը կլանում է լույսը ֆոտոսինթեզի համար', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['քարոտին', 'քլորոֆիլ', 'քսանտոֆիլ', 'անտոցիան'], correct: 1, explanation: 'Քլորոֆիլը կանաչ պիգմենտ է, որը կլանում է լույսը ֆոտոսինթեզի համար', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-bio-4', question: 'Միտոքոնդրիայի ներսում տեղի ունեցող գործընթացը, որը թողնում է մեծ քանակությամբ էներգիա', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['ֆոտոսինթեզ', 'բջջային շնչառություն', 'սպիտակուցի սինթեզ', 'ԴՆԹ-ի ռեպլիկացիա'], correct: 1, explanation: 'Միտոքոնդրիայում տեղի է ունենում բջջային շնչառություն, որը թողնում է մեծ քանակությամբ էներգիա', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-bio-5', question: 'Բույսերի մոտ ջրի և հանքային աղերի տեղափոխումը կատարվում է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['ֆլոեմով', 'քսիլեմով (ջրատար անոթներով)', 'ստոմատներով', 'միջբջջային տարածություններով'], correct: 1, explanation: 'Բույսերի մոտ ջուրը և հանքային աղերը տեղափոխվում են քսիլեմով (ջրատար անոթներով)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-bio-6', question: 'Բույսերի մոտ օրգանական նյութերի (շաքարների) տեղափոխումը կատարվում է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['քսիլեմով', 'ֆլոեմով (սննդատար անոթներով)', 'արմատային մազիկներով', 'տերևների երակներով'], correct: 1, explanation: 'Բույսերի մոտ օրգանական նյութերը տեղափոխվում են ֆլոեմով (սննդատար անոթներով)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-bio-7', question: 'Մարդու մոտ արյան մեջ թթվածինը կապվում է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['հեմոգլոբինի հետ (էրիթրոցիտներում)', 'պլազմայի հետ', 'սպիտակ գնդիկների հետ', 'թրոմբոցիտների հետ'], correct: 0, explanation: 'Թթվածինը արյան մեջ կապվում է հեմոգլոբինի հետ (էրիթրոցիտներում)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-bio-8', question: 'Մարդու մոտ թոքերում գազափոխանակությունը տեղի է ունենում', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['բրոնխներում', 'ալվեոլներում', 'շնչափողում', 'քթի խոռոչում'], correct: 1, explanation: 'Մարդու մոտ թոքերում գազափոխանակությունը տեղի է ունենում ալվեոլներում', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-bio-9', question: 'Մարդու մոտ մեզի առաջացումը կատարվում է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['լյարդում', 'երիկամներում (նեֆրոններում)', 'միզապարկում', 'միզուկում'], correct: 1, explanation: 'Մեզի առաջացումը կատարվում է երիկամներում (նեֆրոններում)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-bio-10', question: 'Բջջի մեջ սպիտակուցների սինթեզը կատարվում է', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['միտոքոնդրիայում', 'ռիբոսոմներում', 'քլորոպլաստում', 'Գոլջիի ապարատում'], correct: 1, explanation: 'Բջջի մեջ սպիտակուցների սինթեզը կատարվում է ռիբոսոմներում', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
            'Անգլերեն': [
                { id: '9-eng-1', question: 'Choose the best word: "It ___ many years ago."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['happens', 'happened', 'has happened', 'will happen'], correct: 1, explanation: '"Many years ago" signals Past Simple: happened.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-eng-2', question: 'Choose the best word: "She usually ___ with her family."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['have dinner', 'has dinner', 'is having dinner', 'will have dinner'], correct: 1, explanation: '"Usually" signals Simple Present: has dinner (3rd person singular).', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-eng-3', question: 'Choose the best word: "I wonder what he ___ about."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['is thinking', 'thinks', 'thought', 'will think'], correct: 0, explanation: '"I wonder what..." + Present Continuous for current action: is thinking.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-eng-4', question: 'Choose the best word: "He ___ a new History book lately."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['has bought', 'bought', 'will buy', 'buys'], correct: 0, explanation: '"Lately" signals Present Perfect: has bought.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-eng-5', question: 'Use the correct phrasal verb: "This room looks very untidy. ___ it ___ a bit." (tidy)', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Turn on', 'Clean up', 'Turn off', 'Cheer up'], correct: 1, explanation: '"Clean up" means to tidy a place.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-eng-6', question: 'Use the correct phrasal verb: "I want to watch TV. ___ it ___, please."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['Turn off', 'Turn on', 'Clean up', 'Cheer up'], correct: 1, explanation: '"Turn on" means to switch a device on.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-eng-7', question: 'Open the brackets using the gerund: "My granny likes (to tell) stories."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['to tell', 'telling', 'told', 'tell'], correct: 1, explanation: '"Like" + gerund (verb+ing): likes telling.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-eng-8', question: 'Open the brackets using the gerund: "She\'s thinking of (to move) to another country."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['to move', 'moved', 'moving', 'move'], correct: 2, explanation: '"Thinking of" + gerund: thinking of moving.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-eng-9', question: 'Change into Indirect Speech: He said to the waitress, "Bring coffee for us, please."', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['He asked the waitress to bring coffee for them.', 'He said the waitress bring coffee.', 'He told the waitress bring coffee for us.', 'He said to bring coffee for him.'], correct: 0, explanation: 'Imperative in indirect speech: asked/told + object + to + infinitive.', difficulty: 3, type: 'multiple_choice', points: 1 },
                { id: '9-eng-10', question: 'Change into Indirect Speech: He said to them, "Did you go to the country last year?"', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['He asked them if they had gone to the country the year before.', 'He asked them did they go to the country last year.', 'He told them if they went to the country last year.', 'He asked them that they had gone to the country.'], correct: 0, explanation: 'Yes/No questions in indirect speech: asked + if/whether + past perfect.', difficulty: 3, type: 'multiple_choice', points: 1 }
            ],
            'Ռուսերեն': [
                { id: '9-rus-1', question: 'Как переводится "здравствуйте"?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['բարև', 'ցտեսություն', 'շնորհակալություն', 'խնդրեմ'], correct: 0, explanation: 'Здравствуйте - բարև', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '9-rus-2', question: 'Как переводится "до свидания"?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['բարև', 'ցտեսություն', 'շնորհակալություն', 'խնդրեմ'], correct: 1, explanation: 'До свидания - ցտեսություն', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '9-rus-3', question: 'Как переводится "спасибо"?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['բարև', 'ցտեսություն', 'շնորհակալություն', 'խնդրեմ'], correct: 2, explanation: 'Спасибо - շնորհակալություն', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '9-rus-4', question: 'Как переводится "пожалуйста"?', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&crop=center', options: ['բարև', 'ցտեսություն', 'շնորհակալություն', 'խնդրեմ'], correct: 3, explanation: 'Пожалуйста - խնդրեմ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '9-rus-5', question: 'Какой это цвет? (синий)', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կարմիր', 'կապույտ', 'կանաչ', 'դեղին'], correct: 1, explanation: 'Синий - կապույտ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '9-rus-6', question: 'Какой это цвет? (красный)', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կարմիր', 'կապույտ', 'կանաչ', 'դեղին'], correct: 0, explanation: 'Красный - կարմիր', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '9-rus-7', question: 'Какой это цвет? (зеленый)', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կարմիր', 'կապույտ', 'կանաչ', 'դեղին'], correct: 2, explanation: 'Зеленый - կանաչ', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '9-rus-8', question: 'Какой это цвет? (желтый)', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747aa?w=400&h=200&fit=crop&crop=center', options: ['կարմիր', 'կապույտ', 'կանաչ', 'դեղին'], correct: 3, explanation: 'Желтый - դեղին', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '9-rus-9', question: 'Кто это? (кошка)', image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400&h=200&fit=crop&crop=center', options: ['շուն', 'կատու', 'կով', 'ձի'], correct: 1, explanation: 'Кошка - կատու', difficulty: 1, type: 'multiple_choice', points: 1 },
                { id: '9-rus-10', question: 'Кто это? (собака)', image: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=400&h=200&fit=crop&crop=center', options: ['շուն', 'կատու', 'կով', 'ձի'], correct: 0, explanation: 'Собака - շուն', difficulty: 1, type: 'multiple_choice', points: 1 }
            ],
            'Պատմություն': [
                { id: '9-history-1', question: 'Ուրարտու թագավորության (Բիայնիլի) գլխավոր աստվածը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Արամազդ', 'Խալդի', 'Վահագն', 'Անահիտ'], correct: 1, explanation: 'Ուրարտու թագավորության գլխավոր աստվածը Խալդին էր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-history-2', question: 'Ուրարտուի ամենահզոր արքաներից մեկը, ում ժամանակ կառուցվել է Էրեբունի ամրոցը (այժմ՝ Երևան)', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Սարդուր II', 'Արգիշտի I', 'Ռուսա II', 'Մենուա'], correct: 1, explanation: 'Արգիշտի I-ի ժամանակ կառուցվել է Էրեբունի ամրոցը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-history-3', question: 'Ուրարտուի մայրաքաղաքը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Էրեբունի', 'Տուշպա', 'Թեիշեբաինի', 'Մուսասիր'], correct: 1, explanation: 'Ուրարտուի մայրաքաղաքը Տուշպան էր', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-history-4', question: 'Ուրարտուն կործանվել է մ.թ.ա. մոտավորապես', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['6-րդ դարի սկզբին', '8-րդ դարի վերջին', '9-րդ դարի կեսերին', '5-րդ դարի վերջին'], correct: 0, explanation: 'Ուրարտուն կործանվել է մ.թ.ա. 6-րդ դարի սկզբին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-history-5', question: 'Արտաշեսյան թագավորությունը հիմնադրվել է մ.թ.ա.', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['189 թ.', '190 թ.', '200 թ.', '95 թ.'], correct: 0, explanation: 'Արտաշեսյան թագավորությունը հիմնադրվել է մ.թ.ա. 189 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-history-6', question: 'Տիգրան Մեծի թագավորության ընթացքում Հայաստանը հասել է իր ամենամեծ տարածքային ընդարձակմանը մ.թ.ա.', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['95–55 թթ.', '189–160 թթ.', '301 թ.', '451 թ.'], correct: 0, explanation: 'Հայաստանը Տիգրան Մեծի ժամանակ ամենամեծ տարածքային ընդարձակմանը հասել է մ.թ.ա. 95–55 թթ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-history-7', question: 'Հայաստանը պաշտոնապես քրիստոնեություն ընդունեց որպես պետական կրոն', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '387 թ.', '405 թ.', '451 թ.'], correct: 0, explanation: 'Հայաստանը քրիստոնեություն ընդունեց որպես պետական կրոն 301 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-history-8', question: 'Մեսրոպ Մաշտոցը հայոց այբուբենը ստեղծեց', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թ.', '387 թ.', '405 թ.', '451 թ.'], correct: 2, explanation: 'Մեսրոպ Մաշտոցը հայոց այբուբենը ստեղծեց 405 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-history-9', question: 'Ավարայրի ճակատամարտը տեղի ունեցավ', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['387 թ.', '405 թ.', '451 թ.', '428 թ.'], correct: 2, explanation: 'Ավարայրի ճակատամարտը տեղի է ունեցավ 451 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-history-10', question: 'Ավարայրի ճակատամարտի հայկական զորքերի գլխավոր հրամանատարը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Վահան Մամիկոնյան', 'Վարդան Մամիկոնյան', 'Վրամշապուհ', 'Արտաշես'], correct: 1, explanation: 'Ավարայրի ճակատամարտի հայկական զորքերի գլխավոր հրամանատարը Վարդան Մամիկոնյանն էր', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
                'Համաշխարհային պատմություն': [
                { id: '9-world-1', question: 'Հին Յուլիոսի ամենահայտնի բուրգը, որը կառուցվել է Քեոփսի (Սուֆուի) համար', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Ստուփա', 'Գիզայի մեծ բուրգը', 'նիկուրատ', 'Պանթեոն'], correct: 1, explanation: 'Հին Յուլիոսի ամենահայտնի բուրգը Գիզայի մեծ բուրգն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-world-2', question: 'Հին Հունաստանի ամենահայտնի ժողովրդավարական պոլիսը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Սպարտա', 'Աթենք', 'Կորնթոս', 'Չեբե'], correct: 1, explanation: 'Հին Հունաստանի ամենահայտնի ժողովրդավարական պոլիսը Աթենքն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-world-3', question: 'Մարաթոնյան ճակատամարտը տեղի է ունեցել մ.թ.ա.', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['490 թ.', '480 թ.', '431 թ.', '338 թ.'], correct: 0, explanation: 'Մարաթոնյան ճակատամարտը տեղի է ունեցել մ.թ.ա. 490 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-world-4', question: 'Ալեքսանդր Մակեդոնացին մահացել է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['323 թ. մ.թ.ա.', '356 թ. մ.թ.ա.', '336 թ. մ.թ.ա.', '301 թ. մ.թ.ա.'], correct: 0, explanation: 'Ալեքսանդր Մակեդոնացին մահացել է 323 թ. մ.թ.ա.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-world-5', question: 'Հռոմեական կայսրության առաջին կայսրը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Յուլիոս Կեսար', 'Օկտավիանոս Ավգուստոս', 'Ներոն', 'Տոնստանտին'], correct: 1, explanation: 'Հռոմեական կայսրության առաջին կայսրը Օկտավիանոս Ավգուստոսն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-world-6', question: 'Հռոմեական կայսրությունը պաշտոնապես բաժանվել է Արևմտյան և Արևելյան մասերի', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['395 թ.', '476 թ.', '330 թ.', '1453 թ.'], correct: 0, explanation: 'Հռոմեական կայսրությունը պաշտոնապես բաժանվել է 395 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-world-7', question: 'Միջնադարյան Եվրոպայում ֆեոդալական համակարգի հիմնական սյունը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop&center', options: ['առևտուրը', 'վասալիտետը և սենյորիտետը', 'քաղաքային ինքնակառավարումը', 'թագավորական իշխանությունը'], correct: 1, explanation: 'Միջնադարյան Եվրոպայում ֆեոդալական համակարգի հիմնական սյունը վասալիտետը և սենյորիտետն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-world-8', question: 'Սաչակրաց արշավանքները սկսվել են', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['1095 թ.', '1054 թ.', '1204 թ.', '1453 թ.'], correct: 0, explanation: 'Սաչակրաց արշավանքները սկսվել են 1095 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-world-9', question: 'Բյուզանդիայի մայրաքաղաքը ընկել է օսմանյան թուրքերի ձեռքը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['1204 թ.', '1453 թ.', '1099 թ.', '476 թ.'], correct: 1, explanation: 'Բյուզանդիայի մայրաքաղաքը ընկել է օսմանյան թուրքերի ձեռքը 1453 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-world-10', question: 'Վերածննդի դարաշրջանի սկիզբը Իտալիայում համարվում է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['XIV դարի կեսեր', 'XV դարի սկիզբ', 'XVI դարի սկիզբ', 'XIII դարի վերջ'], correct: 0, explanation: 'Վերածննդի դարաշրջանի սկիզբը Իտալիայում համարվում է XIV դարի կեսեր', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
                'Հայոց եկեղեցու պատմություն': [
                { id: '9-church-1', question: 'Հայ Առաքելական Եկեղեցին պաշտոնապես ընդունեց քրիստոնեությունը որպես պետական կրոն', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['301 թվականին', '387 թվականին', '405 թվականին', '451 թվականին'], correct: 0, explanation: 'Հայաստան պետոնապես կրոն 301 թ.', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-church-2', question: 'Հայոց եկեղեցու առաջին կաթողիկոսը համարվում է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Գրիգոր Լուսավորիչ', 'Ներսես Աշխահազնակ', 'Սահակ Պարթև', 'Մեսրոպ Մաշտոց'], correct: 0, explanation: 'Հայոց եկեղեցու առաջին կաթողիկոսը Գրիգոր Լուսավորիչն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-church-3', question: 'Հայոց եկեղեցին պաշտոնապես անվանվում է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Հայ Առաքելական Եկեղեցի', 'Հայ Կաթոլիկ Եկեղեցի', 'Հայ Բողոքական Եկեղեցի', 'Հայ Ուղղափառ Եկեղեցի'], correct: 0, explanation: 'Հայոց եկեղեցին պաշտոնապես անվանվում է Հայ Առաքելական Եկեղեցի', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-church-4', question: 'Հայոց եկեղեցին Քաղկեդոնի ժողովի (451 թ.) որոշումները չընդունեց և մնաց', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['դիոֆիզիտ', 'միոֆիզիտ (միաբնույթ)', 'նեստորական', 'արիական'], correct: 1, explanation: 'Հայոց եկեղեցին Քաղկեդոնի ժողովի որոշումները չընդունեց և մնաց միոֆիզիտությունը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-church-5', question: 'Հայոց եկեղեցու առաջին կաթողիկոսարանը գտնվում էր', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Երևանում', 'Վաղարշապատում (Էջմիածին)', 'Անիում', 'Դվինում'], correct: 1, explanation: 'Հայոց եկեղեցու առաջին կաթողիկոսարանը գտնվում էր Վաղարշապատում (Էջմիածին)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-church-6', question: 'Հայոց եկեղեցու պատմության մեջ «Սահակ-Մեսրոպյան շրջանը» կապված է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['այբուբենի ստեղծման և հայերեն գրականության ծննդյան հետ', 'Ավարայրի ճակատամարտի հետ', 'Կիլիկիայի թագավորության հետ', 'Առաջին Հանրապետության հետ'], correct: 0, explanation: '«Սահակ-Մեսրոպյան շրջանը» կապված է այբուբենի ստեղծման և հայերեն գրականության ծննդյան հետ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-church-7', question: 'Հայոց եկեղեցին արդի ժամանակներում պաշտոնապես կոչվում է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Հայ Առաքելական Առաքելական Եկեղեցի', 'Հայ Կաթողիկ Եկեղեցի', 'Հայ Բողոքական Եկեղեցի', 'Հայ Ուղղափառ Եկեղեցի'], correct: 0, explanation: 'Հայոց եկեղեցին արդի ժամանակներում պաշտոնապես կոչվում է Հայ Առաքելական Եկեղեցի', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-church-8', question: 'Հայոց եկեղեցու կաթողիկոսությունը բաժանվել է երկու մասի 20-րդ դարի սկզբին', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Էջմիածնի և Կիլիկիայի կաթողիկոսություններ', 'Էջմիածնի և Առաքելական կաթողիկոսություններ', 'Էջմիածնի և Կոստանդնուպոլսի կաթողիկոսություններ', 'Էջմիածնի և Արցախի կաթողիկոսություններ'], correct: 0, explanation: 'Հայոց եկեղեցու կաթողիկոսությունը բաժանվել է Էջմիածնի և Կիլիկիայի կաթողիկոսություններ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-church-9', question: 'Հայոց եկեղեցու պատմության մեջ «Դվինի ժողովը» (506 թ.) որոշեց', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['ընդունել Քաղկեդոնի ժողովը', 'մերժել Քաղկեդոնի ժողովը և հաստատել միոֆիզիտությունը', 'ընդունել արիականությունը', 'ստեղծել հայերեն այբուբենը'], correct: 1, explanation: 'Դվինի ժողովը որոշեց մերժել Քաղկեդոնի ժողովը և հաստատել միոֆիզիտությունը', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-church-10', question: 'Հայոց եկեղեցու առաջին կաթողիկոսարանը գտնվում էր', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['Արտաշատում', 'Վաղարշապատում (Էջմիածին)', 'Մվինում', 'Անիում'], correct: 1, explanation: 'Հայոց եկեղեցու առաջին կաթողիկոսարանը գտնվում էր Վաղարշապատում (Էջմիածին)', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
                'Հասարակագիտություն': [
                { id: '9-social-1', question: 'Հասարակությունը որպես համակարգ բնութագրվում է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['միայն անհատների գործունեությամբ', 'անհատների, խմբերի, հաստատությունների և հարաբերությունների փոխկապակցվածությամբ', 'միայն տնտեսական գործոններով', 'միայն կրոնական համոզմունքներով'], correct: 1, explanation: 'Հասարակությունը բնութագրվում է անհատների, խմբերի, հաստատությունների և հարաբերությունների փոխկապակցվածությամբ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-social-2', question: 'Հասարակական հարաբերությունների հիմնական տեսակներից մեկը չէ', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['տնտեսական', 'քաղաքական', 'ընտանեկան-ամուսնական', 'ֆիզիկական'], correct: 3, explanation: 'Ֆիզիկականը հասարակական հարաբերությունների տեսակ չէ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-social-3', question: 'Սոցիալական խավի հիմնական նշանը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['ընդհանուր տարածքը', 'ընդհանուր տնտեսական դիրքը և եկամտի մակարդակը', 'ընդհանուր կրոնը', 'ընդհանուր տարիքը'], correct: 1, explanation: 'Սոցիալական խավի հիմնական նշանը ընդհանուր տնտեսական դիրքը և եկամտի մակարդակն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-social-4', question: 'Ընտանիքը որպես սոցիալական ինստիտուտ կատարում է հետևյալ գործառույթներից ոչ մեկը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['վերարտադրողական', 'դաստիարակչական', 'տնտեսական', 'ռազմական'], correct: 3, explanation: 'Ընտանիքը ռազմական գործառույթ չի կատարում', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-social-5', question: 'Քաղաքական իշխանության հիմնական նշանը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['կամավորությունը', 'պարտադիրությունը և օրինականությունը', 'ժամանակավորությունը', 'անձնական բնույթը'], correct: 1, explanation: 'Քաղաքական իշխանության հիմնական նշանը պարտադիրությունը և օրինականությունն է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-social-6', question: 'Պետությունը որպես քաղաքական ինստիտուտ ունի հետևյալ հատկանիշներից ոչ մեկը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['տարածք', 'բնակչություն', 'իշխանություն', 'կամավոր մասնակցություն'], correct: 3, explanation: 'Պետությունը կամավոր մասնակցություն հատկանիշ չունի', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-social-7', question: 'Քաղացիական հասարակության հիմնական բաղադրիչը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['պետական մարմինները', 'ոչ կառավարական կազմակերպությունները, հասարակական շարժումները, միությունները', 'զինված ուժերը', 'դատական համակարգը'], correct: 1, explanation: 'Քաղացիական հասարակության հիմնական բաղադրիչը ոչ կառավարական կազմակերպություններն են', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-social-8', question: 'Իրավունքի հիմնական աղբյուրներից մեկը', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['սովորույթը', 'կրոնական գրքերը', 'գիտական աշխատությունները', 'գեղարվեստական ստեղծագործությունները'], correct: 0, explanation: 'Սովորույթը իրավունքի հիմնական աղբյուրներից է', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-social-9', question: 'Հայաստանի Հանրապետության Սահմանադրությունը ընդունվել է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['1995 թվականին', '2005 թվականին', '2015 թվականին', '1991 թվականին'], correct: 0, explanation: 'Հայաստանի Հանրապետության Սահմանադրությունը ընդունվել է 1995 թվականին', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-social-10', question: 'Հայաստանի Հանրապետությունում պետական իշխանությունը իրականացվում է', image: 'https://images.unsplash.com/photo-1566576912328-d58f66b77be6?w=400&h=200&fit=crop&crop=center', options: ['միայն նախագահի կողմից', 'օրենսդիր, գործադիր և դատական իշխանությունների բաժանման սկզբունքով', 'միայն խորհրդարանի կողմից', 'միայն կառավարության կողմից'], correct: 1, explanation: 'Հայաստանում պետական իշխանությունը իրականացվում է օրենսդիր, գործադիր և դատական իշխանությունների բաժանման սկզբունքով', difficulty: 2, type: 'multiple_choice', points: 1 }
            ],
                'Ինֆորմատիկա': [
                { id: '9-info-1', question: 'Համակարգչի պրոցեսորը (CPU) կատարում է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['միայն հաշվարկներ', 'հրահանգների ընթերցում, վերլուծություն և կատարում', 'միայն տվյալների պահպանում', 'միայն էկրանի ցուցադրում'], correct: 1, explanation: 'CPU-ն կատարում է հրահանգների ընթերցում, վերլուծություն և կատարում', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-info-2', question: 'RAM-ի և ROM-ի հիմնական տարբերությունը', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['RAM-ը մշտական է, ROM-ը ժամանակավոր', 'RAM-ը կարող է փոխվել, ROM-ը՝ ոչ (կամ շատ դժվար)', 'ROM-ը ավելի արագ է աշխատում', 'RAM-ը պահում է միայն ծրագրեր, ROM-ը՝ ֆայլեր'], correct: 1, explanation: 'RAM-ը կարող է փոխվել, ROM-ը՝ ոչ (կամ շատ դժվար)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-info-3', question: '1 բայթը հավասար է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['4 բիթ', '8 բիթ', '16 բիթ', '1024 բիթ'], correct: 1, explanation: '1 բայթը հավասար է 8 բիթ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-info-4', question: '1 Գիգաբայթը (GB) հավասար է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['1024 Մեգաբայթ', '1000 Մեգաբայթ', '1024 Կիլոբայթ', '1 միլիոն Բայթ'], correct: 0, explanation: '1 Գիգաբայթը հավասար է 1024 Մեգաբայթ', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-info-5', question: 'Ֆայլի ընդլայնումը .html նշանակում է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['գործարկվող ծրագիր', 'հիպերտեքստային նշագրման լեզու', 'պատկեր', 'վիդեո'], correct: 1, explanation: '.html ընդլայնումը նշանակում է հիպերտեքստային նշագրման լեզու', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-info-6', question: 'IP հասցեն նշանակում է', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['Internet Protocol Address', 'Internet Provider Address', 'Internal Protocol Address', 'Internet Password'], correct: 0, explanation: 'IP հասցեն նշանակում է Internet Protocol Address', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-info-7', question: 'HTTPS-ի և HTTP-ի հիմնական տարբերությունը', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['HTTPS-ը ավելի արագ է', 'HTTPS-ը կոդավորված է (անվտանգ կապ)', 'HTTP-ը անվճար է', 'HTTPS-ը միայն տեքստ է ցույց տալիս'], correct: 1, explanation: 'HTTPS-ը կոդավորված է (անվտանգ կապ)', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-info-8', question: 'Ալգորիթմը պետք է ունենա հետևյալ հատկություններից ոչ մեկը', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['վերջնականություն', 'որոշակիություն', 'անորոշություն', 'արդյունավետություն'], correct: 2, explanation: 'Ալգորիթմը պետք է ունենա անորոշություն', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-info-9', question: 'Բինար համակարգում 101101 թվի տասնորդական համարժեքը', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['45', '53', '61', '37'], correct: 0, explanation: '101101 բինարային թիվը տասնորդական համակարգում հավասար է 45', difficulty: 2, type: 'multiple_choice', points: 1 },
                { id: '9-info-10', question: 'Հակավիրուսային ծրագրի հիմնական գործառույթը', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&crop=center', options: ['ֆայլեր ստեղծելը', 'հայտնաբերել և չեզոքացնել վիրուսները և չարամիտ ծրագրերը', 'ինտերնետի արագությունը բարձրացնելը', 'էկրանը պաշտպանելը'], correct: 1, explanation: 'Հակավիրուսային ծրագրի հիմնական գործառույթը հայտնաբերել և չեզոքացնել վիրուսները և չարամիտ ծրագրերը', difficulty: 2, type: 'multiple_choice', points: 1 }
                ]
            };


// Note: This is a partial JavaScript file. The complete file contains all the questions and functions.
// Due to size limitations, I've included the main structure and key functions.
// You would need to copy the complete JavaScript content from the original file.
const sendEmailBtn = document.getElementById('send-email-btn')
// App State
const appState = {
            currentUser: null,
            currentGrade: null,
            currentSubject: null,
            currentQuestionIndex: 0,
            currentQuestions: [],
            selectedOption: null,
            studentPhoto: null,
            studentsData: JSON.parse(localStorage.getItem('schoolStudents')) || {},
            teacherData: JSON.parse(localStorage.getItem('teacherData')) || {},
            aiCharacter: {},
            whiteboardData: '',
            searchQuery: ''
        };

// Initialize EmailJS - Replace with your actual public key
(function() {
    // emailjs.init("YOUR_PUBLIC_KEY"); // Uncomment and replace with actual key
    console.log('EmailJS initialization disabled - add your public key');
})();

// Utility Functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.background = type === 'success' ? '#06D6A0' : 
                                    type === 'error' ? '#EF476F' : 
                                    type === 'warning' ? '#f8961e' : '#4361ee';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function switchAuthTab(tab) {
    const tabs = document.querySelectorAll('.auth-tab');
    const studentAuth = document.getElementById('studentAuth');
    const teacherAuth = document.getElementById('teacherAuth');
    
    tabs.forEach(t => t.classList.remove('active'));
    
    if (tab === 'student') {
        tabs[0].classList.add('active');
        studentAuth.style.display = 'block';
        teacherAuth.style.display = 'none';
    } else {
        tabs[1].classList.add('active');
        studentAuth.style.display = 'none';
        teacherAuth.style.display = 'block';
    }
}

function quickLogin(email, password) {
    document.getElementById('teacherEmail').value = email;
    document.getElementById('teacherPassword').value = password;
    teacherLogin();
}

// FaceID Login Functions
function startFaceIDLogin() {
    document.getElementById('faceIDModal').style.display = 'block';
    setupFaceIDCamera();
}

function setupFaceIDCamera() {
    if (!appState.faceIDCameraActive) {
        Webcam.set({
            width: 400,
            height: 300,
            image_format: 'jpeg',
            jpeg_quality: 90
        });
        
        Webcam.attach('#faceIDCamera');
        appState.faceIDCameraActive = true;
    }
}

function closeFaceIDModal() {
    document.getElementById('faceIDModal').style.display = 'none';
    if (appState.faceIDCameraActive && Webcam) {
        Webcam.reset();
        appState.faceIDCameraActive = false;
    }
}

function captureFaceForLogin() {
    if (!Webcam) {
        showNotification('Տեսանկարը հասանելի չէ', 'error');
        return;
    }
    
    Webcam.snap(function(data_uri) {
        document.getElementById('faceIDCameraContainer').style.display = 'none';
        document.getElementById('faceIDScanning').style.display = 'block';
        
        // Simulate face recognition process
        setTimeout(() => {
            performFaceRecognition(data_uri);
        }, 2000);
    });
}

function performFaceRecognition(capturedFace) {
    // Load all registered students from localStorage
    loadStudentsData();
    
    // For demo purposes, we'll simulate face recognition
    // In a real implementation, this would use a face recognition API
    let matchedStudent = null;
    
    // Check all students across all grades
    for (const grade in appState.studentsData) {
        const students = appState.studentsData[grade];
        for (const student of students) {
            if (student.photo && Math.random() > 0.3) { // Simulate 70% success rate
                matchedStudent = student;
                break;
            }
        }
        if (matchedStudent) break;
    }
    
    if (matchedStudent) {
        appState.faceIDMatchedStudent = matchedStudent;
        showFaceIDVerificationModal(matchedStudent);
    } else {
        showNotification('Չհաջողվեց գտնել համապատասխան։ Խնդրում եմ փորձեք նորից կամ գրանցվեք', 'warning');
        closeFaceIDModal();
    }
}

function showFaceIDVerificationModal(student) {
    document.getElementById('faceIDModal').style.display = 'none';
    
    // Set verification modal content
    document.getElementById('verificationStudentPhoto').src = student.photo || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iNTAiIGZpbGw9IiM0MzYxZWUiLz48cGF0aCBkPSJNNTAgNTVDNjEuNTk4IDU1IDcxIDQ1LjU5OCA3MSAzNEM3MSAyMi40MDIgNjEuNTk4IDEzIDUwIDEzUzI5IDIyLjQwMiAyOSAzNGMwIDExLjU5OCA5LjQwMiAyMSAyMXoiIGZpbGw9IndoaXRlIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSI3MCIgcj0iMjUiIGZpbGw9IndoaXRlIi8+PC9zdmc+';
    document.getElementById('verificationStudentName').textContent = `${student.firstName} ${student.lastName} ${student.patronymic || ''}`;
    document.getElementById('verificationStudentGrade').textContent = `${student.grade}-րդ դասարան`;
    document.getElementById('verificationWelcomeName').textContent = `Դուք ${student.firstName} ${student.lastName} ${student.patronymic || ''}՞`;
    
    document.getElementById('faceIDVerificationModal').style.display = 'block';
}

function closeFaceIDVerificationModal() {
    document.getElementById('faceIDVerificationModal').style.display = 'none';
    if (appState.faceIDCameraActive && Webcam) {
        Webcam.reset();
        appState.faceIDCameraActive = false;
    }
}

function confirmFaceIDLogin() {
    if (appState.faceIDMatchedStudent) {
        appState.currentStudent = appState.faceIDMatchedStudent;
        localStorage.setItem('currentStudent', JSON.stringify(appState.currentStudent));
        
        closeFaceIDVerificationModal();
        showStudentDashboard();
        showNotification(`Բարև ${appState.currentStudent.firstName}! Հաջողությամբ մուտք գործեցիք`, 'success');
    }
}

function cancelFaceIDLogin() {
    closeFaceIDVerificationModal();
    appState.faceIDMatchedStudent = null;
}

function startStudentRegistration() {
    const grade = document.getElementById('studentGrade').value;
    if (!grade) {
        showNotification('Խնդրում եմ ընտրեք դասարանը', 'error');
        return;
    }
    
    // Store the selected grade for later use
    appState.selectedGrade = grade;
    
    // Hide auth screen and show camera screen
    document.getElementById('authScreen').classList.add('hidden');
    document.getElementById('cameraScreen').classList.remove('hidden');
    
    // Setup camera for photo capture
    setupCamera();
    
    showNotification('Խնդրում եմ լուսանկարվեք գրանցման համար', 'info');
}

// Camera Functions
function setupCamera() {
    console.log('Setting up camera...');
    
    if (!Webcam) {
        showNotification('Webcam գրանցածը չի հայտնվում', 'error');
        return;
    }
    
    try {
        Webcam.set({
            width: 640,
            height: 480,
            image_format: 'jpeg',
            jpeg_quality: 90
        });
        
        Webcam.attach('#camera');
        console.log('Camera attached successfully');
        
        // Wait a moment for camera to initialize
        setTimeout(() => {
            const cameraElement = document.getElementById('camera');
            if (cameraElement && cameraElement.children.length === 0) {
                showNotification('Տեսանկարի միացումը ձախողվեց', 'warning');
            }
        }, 2000);
        
    } catch (error) {
        console.error('Camera setup error:', error);
        showNotification('Տեսանկարի տեղադրման սխալ էրեր', 'error');
    }
}

function capturePhoto() {
    console.log('capturePhoto called');
    
    if (!Webcam) {
        showNotification('Տեսանկարը հասանելի չէ', 'error');
        return;
    }
    
    try {
        Webcam.snap(function(data_uri) {
            console.log('Photo captured:', data_uri);
            appState.capturedImage = data_uri;

            debugger
            
            // Set photo source
            const photoElement = document.getElementById('capturedPhoto');
            if (photoElement) {
                photoElement.src = data_uri;
                console.log('Photo source set');
            }
            
            // Hide camera container and show photo preview (keep cameraScreen visible)
            const cameraContainer = document.querySelector('.webcam-container');
            const photoPreview = document.getElementById('photoPreview');
            
            if (cameraContainer) {
                cameraContainer.classList.add('hidden');
                console.log('Camera container hidden');
            }
            
            if (photoPreview) {
                photoPreview.classList.remove('hidden');
                console.log('Photo preview shown');
                
                // Force the question-image container to be visible
                const questionImage = photoPreview.querySelector('.question-image');
                if (questionImage) {
                    questionImage.style.display = 'block !important';
                }
                
                // Force the photo image to be visible
                const capturedPhoto = document.getElementById('capturedPhoto');
                if (capturedPhoto) {
                    capturedPhoto.src = data_uri;
                    capturedPhoto.style.display = 'block !important';
                    capturedPhoto.style.maxHeight = '300px !important';
                    capturedPhoto.style.maxWidth = '100% !important';
                    capturedPhoto.style.margin = '0 auto 20px auto !important';
                    
                    // Add error handling for image loading
                    capturedPhoto.onerror = function() {
                        console.error('Failed to load captured photo');
                    };
                    
                    capturedPhoto.onload = function() {
                        console.log('Image loaded successfully');
                    };
                }
                
                // Force form visibility with timeout
                setTimeout(() => {
                    const formGroups = photoPreview.querySelectorAll('.form-group');
                    console.log('Form groups found:', formGroups.length);
                    
                    // Log the actual positions and sizes
                    formGroups.forEach((group, index) => {
                        const rect = group.getBoundingClientRect();
                        console.log(`Form group ${index} position:`, {
                            top: rect.top,
                            left: rect.left,
                            width: rect.width,
                            height: rect.height,
                            visible: rect.height > 0
                        });
                        
                        group.style.display = 'block !important';
                        group.style.visibility = 'visible !important';
                        group.style.opacity = '1 !important';
                        group.style.border = '2px solid green';
                        group.style.position = 'relative !important';
                        group.style.zIndex = '1000 !important';
                        group.style.height = 'auto !important';
                        group.style.width = '100% !important';
                        group.style.minHeight = '80px !important';
                        group.style.padding = '10px !important';
                        group.style.margin = '10px 0 !important';
                        group.style.background = 'white !important';
                        console.log(`Form group ${index} made visible`);
                    });
                    
                    const inputs = photoPreview.querySelectorAll('input');
                    console.log('Inputs found:', inputs.length);
                    inputs.forEach((input, index) => {
                        const rect = input.getBoundingClientRect();
                        console.log(`Input ${index} position:`, {
                            top: rect.top,
                            left: rect.left,
                            width: rect.width,
                            height: rect.height,
                            visible: rect.height > 0
                        });
                        
                        input.style.display = 'block !important';
                        input.style.visibility = 'visible !important';
                        input.style.opacity = '1 !important';
                        input.style.position = 'relative !important';
                        input.style.zIndex = '1001 !important';
                        input.style.height = '40px !important';
                        input.style.width = '100% !important';
                        input.style.border = '1px solid blue !important';
                        input.style.background = 'white !important';
                        input.style.padding = '5px !important';
                        input.style.margin = '5px 0 !important';
                        console.log(`Input ${index} made visible`);
                    });
                    
                    // Also force labels and buttons to be visible
                    const labels = photoPreview.querySelectorAll('label');
                    labels.forEach((label, index) => {
                        label.style.display = 'block !important';
                        label.style.visibility = 'visible !important';
                        label.style.opacity = '1 !important';
                        label.style.color = 'black !important';
                        label.style.fontSize = '16px !important';
                        label.style.marginBottom = '5px !important';
                    });
                    
                    const buttons = photoPreview.querySelectorAll('button');
                    buttons.forEach((button, index) => {
                        button.style.display = 'inline-block !important';
                        button.style.visibility = 'visible !important';
                        button.style.opacity = '1 !important';
                        button.style.position = 'relative !important';
                        button.style.zIndex = '1002 !important';
                        button.style.height = '40px !important';
                        button.style.width = 'auto !important';
                        button.style.margin = '5px !important';
                    });
                    
                    // Log final photo preview dimensions
                    const previewRect = photoPreview.getBoundingClientRect();
                    console.log('Photo preview final dimensions:', {
                        width: previewRect.width,
                        height: previewRect.height,
                        top: previewRect.top,
                        left: previewRect.left
                    });
                }, 100);
            } else {
                console.error('Photo preview element not found!');
            }
        });
    } catch (error) {
        console.error('Error capturing photo:', error);
        showNotification('Նկարանկարելու սխալ էրեր', 'error');
    }
}

function retakePhoto() {
    appState.capturedImage = null;
    document.getElementById('photoPreview').classList.add('hidden');
    document.querySelector('.webcam-container').classList.remove('hidden');
}

function saveStudentProfile() {
    console.log('saveStudentProfile called');
    
    const firstName = document.getElementById('studentFirstName');
    const lastName = document.getElementById('studentLastName');
    const patronymic = document.getElementById('studentPatronymic');
    const grade = appState.selectedGrade || document.getElementById('studentGrade').value;
    
    console.log('Form elements found:', { 
        firstNameElement: !!firstName, 
        lastNameElement: !!lastName, 
        patronymicElement: !!patronymic 
    });
    
    const firstNameValue = firstName ? firstName.value : '';
    const lastNameValue = lastName ? lastName.value : '';
    const patronymicValue = patronymic ? patronymic.value : '';
    
    console.log('Form values:', { firstNameValue, lastNameValue, patronymicValue, grade });
    
    if (!firstNameValue || !lastNameValue || !grade) {
        showNotification('Խնդրում եմ լրացրեք բոլոր դաշտերը', 'error');
        return;
    }
    
    const student = {
        id: Date.now().toString(),
        firstName: firstNameValue,
        lastName: lastNameValue,
        patronymic: patronymicValue,
        grade,
        photo: appState.capturedImage,
        registrationDate: new Date().toLocaleString('hy-AM'),
        subjects: {}
    };
    
    console.log('Student object created:', student);
    
    appState.currentStudent = student;
    localStorage.setItem('currentStudent', JSON.stringify(student));
    
    // Save to students database for teacher access
    if (!appState.studentsData[grade]) {
        appState.studentsData[grade] = [];
    }
    appState.studentsData[grade].push(student);
    localStorage.setItem('schoolStudents', JSON.stringify(appState.studentsData));
    
    showStudentDashboard();
    showNotification('Աշակերտի պրոֆիլը հաջողությամբ ստեղծվեց', 'success');
}

function showStudentDashboard() {
    document.getElementById('authScreen').classList.add('hidden');
    document.getElementById('cameraScreen').classList.add('hidden');
    document.getElementById('photoPreview').classList.add('hidden');
    document.getElementById('studentDashboard').classList.remove('hidden');
    
    displayStudentInfo();
    displaySubjects();
}

function displayStudentInfo() {
    const student = appState.currentStudent;
    document.getElementById('studentAvatar').src = student.photo || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iNTAiIGZpbGw9IiM0MzYxZWUiLz48cGF0aCBkPSJNNTAgNTVDNjEuNTk4IDU1IDcxIDQ1LjU5OCA3MSAzNEM3MSAyMi40MDIgNjEuNTk4IDEzIDUwIDEzUzI5IDIyLjQwMiAyOSAzNGMwIDExLjU5OCA5LjQwMiAyMSAyMXoiIGZpbGw9IndoaXRlIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSI3MCIgcj0iMjUiIGZpbGw9IndoaXRlIi8+PC9zdmc+';
    document.getElementById('studentName').textContent = `${student.firstName} ${student.lastName}`;
    document.getElementById('studentGrade').textContent = `${student.grade}-րդ դասարան`;
    document.getElementById('aiStudentName').textContent = student.firstName;
}

function displaySubjects() {
    const subjects = gameData.subjectsByGrade[appState.currentStudent.grade];
    const subjectsGrid = document.getElementById('subjectsGrid');
    subjectsGrid.innerHTML = '';
    
    subjects.forEach(subject => {
        const style = gameData.subjectStyles[subject.name];
        const subjectCard = document.createElement('div');
        subjectCard.className = 'subject-card';
        subjectCard.style.borderLeftColor = style.color;
        subjectCard.onclick = () => startSubject(subject.name);
        
        const studentSubject = appState.currentStudent.subjects[subject.name];
        const percentage = studentSubject ? studentSubject.percentage : 0;
        const completed = studentSubject ? studentSubject.completed : 0;
        
        subjectCard.innerHTML = `
            <div class="subject-icon">${style.icon}</div>
            <div class="subject-name">${subject.name}</div>
            <div class="subject-stats">
                <div class="stat-item">
                    <div class="stat-value">${percentage.toFixed(1)}%</div>
                    <div>Արդյունք</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${completed}</div>
                    <div>Ավարտված</div>
                </div>
            </div>
        `;
        
        subjectsGrid.appendChild(subjectCard);
    });
}

// ... սա քո ֆայլի նախորդ կոդն է ...

function loadQuestionsDatabase() {
    // This would load all the questions for all grades and subjects
    // For brevity, this is shown as placeholder
    console.log('Questions database loaded');
}

// Audio Functions (DISABLED)
function speakText(text) {
    // Speech synthesis disabled - no sound
    return;
}

function playEffect(type) {
    // Sound effects disabled - no sound
    return;
}

// Search Functions
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (!searchTerm) {
        showNotification('Խնդրում եմ մուտքագրեք որոնման բառ', 'warning');
        return;
    }
    
    const results = [];
    const grade = appState.currentStudent.grade;
    
    // Search through all subjects and questions
    for (const subject of gameData.subjectsByGrade[grade]) {
        const questions = gameData.questionsDatabase[grade][subject.name];
        questions.forEach((question, index) => {
            if (question.question.toLowerCase().includes(searchTerm) ||
                question.options.some(opt => opt.toLowerCase().includes(searchTerm))) {
                results.push({
                    subject: subject.name,
                    questionIndex: index,
                    question: question.question
                });
            }
        });
    }
    
    displaySearchResults(results);
}

function displaySearchResults(results) {
    const modal = document.getElementById('searchModal');
    const content = document.getElementById('searchResultsContent');
    
    if (results.length === 0) {
        content.innerHTML = '<p style="text-align: center; color: #666;">Արդյունքներ չգտնվեցին</p>';
    } else {
        content.innerHTML = results.map(result => `
            <div style="padding: 15px; border-bottom: 1px solid #eee; cursor: pointer;" 
                 onclick="startSearchQuestion('${result.subject}', ${result.questionIndex})">
                <div style="font-weight: bold; color: var(--primary-color);">${result.subject}</div>
                <div style="margin-top: 5px;">${result.question}</div>
            </div>
        `).join('');
    }
    
    modal.style.display = 'block';
}

function startSearchQuestion(subject, questionIndex) {
    closeSearchModal();
    startSubject(subject);
    appState.currentQuestionIndex = questionIndex;
    displayQuestion();
}

function closeSearchModal() {
    document.getElementById('searchModal').style.display = 'none';
}

// AI Chat Functions
function askAI(question) {
    openAIChat();
    setTimeout(() => {
        const aiMessage = document.getElementById('aiChatMessages');
        aiMessage.innerHTML += `
            <div style="padding: 10px; margin: 10px 0; background: #f0f8ff; border-radius: 8px; border-left: 4px solid var(--primary-color);">
                <strong>Դուք:</strong> ${question}
            </div>
        `;
        
        // Simulate AI response
        setTimeout(() => {
            aiMessage.innerHTML += `
                <div style="padding: 10px; margin: 10px 0; background: white; border-radius: 8px; border-left: 4px solid var(--primary-color);">
                    <strong>AI:</strong> ${getAIResponse(question)}
                </div>
            `;
            aiMessage.scrollTop = aiMessage.scrollHeight;
        }, 1000);
    }, 500);
}

function getAIResponse(question) {
    const responses = {
        'մաթեմատիկական': 'Մաթեմատիկական խնդիրներ լուծելիս կարևոր է հասկանալ պայմանը, գտնել հայտնիները և տրամաբանորեն մտածել։',
        'իմպուլս': 'Իմպուլսը ֆիզիկական մեծություն է, որը ցույց է տալիս մարմնի շարժման քանակը։ Այն հավասար է զանգվածի և արագության արտադրյալին։',
        'html': 'HTML-ը (HyperText Markup Language) վեբ էջերի նշանակման լեզու է, որը օգտագործվում է վեբ կայքերի կառուցվածքը ստեղծելու համար։',
        'բլոգ': 'Բլոգը վեբ կայք է, որտեղ մարդիկ կիսվում են իրենց մտքերով, փորձով կամ գիտելիքներով։'
    };
    
    for (const key in responses) {
        if (question.toLowerCase().includes(key)) {
            return responses[key];
        }
    }
    
    return 'Սա շատ հետաքրքիր հարց է։ Կարող եմ օգնել ձեզ հասկանալ այս թեման։ Կարող եք նաև որոնել հարցերի բազայում։';
}

function openAIChat() {
    document.getElementById('aiChatModal').style.display = 'block';
}

function closeAIChatModal() {
    document.getElementById('aiChatModal').style.display = 'none';
}

function sendAIMessage() {
    const input = document.getElementById('aiChatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    const aiMessage = document.getElementById('aiChatMessages');
    aiMessage.innerHTML += `
        <div style="padding: 10px; margin: 10px 0; background: #f0f8ff; border-radius: 8px; border-left: 4px solid var(--primary-color);">
            <strong>Դուք:</strong> ${message}
        </div>
    `;
    
    input.value = '';
    
    setTimeout(() => {
        aiMessage.innerHTML += `
            <div style="padding: 10px; margin: 10px 0; background: white; border-radius: 8px; border-left: 4px solid var(--primary-color);">
                <strong>AI:</strong> ${getAIResponse(message)}
            </div>
        `;
        aiMessage.scrollTop = aiMessage.scrollHeight;
    }, 1000);
}

// Utility Functions
function logout() {
    appState.currentStudent = null;
    localStorage.removeItem('currentStudent');
    showAuthScreen();
    showNotification('Դուք դուրս եկաք համակարգից', 'info');
}

function clearSelection() {
    const checkboxes = document.querySelectorAll('.student-checkbox:checked');
    checkboxes.forEach(cb => cb.checked = false);
    updateSelectedCount();
}

function updateSelectedCount() {
    const checkboxes = document.querySelectorAll('.student-checkbox:checked');
    document.getElementById('selectedCount').textContent = `${checkboxes.length} ընտրված`;
} // <--- Սա քո ֆայլի հին վերջին տողն է

// ԱՅՍՏԵՂԻՑ ՍԿՍԱԾ ՏԵՂԱԴՐԻՐ ՆՈՐ ՖՈՒՆԿՑԻԱՆԵՐԸ.

function toggleSelectAll(masterCheckbox) {
    const checkboxes = document.querySelectorAll('.student-checkbox');
    checkboxes.forEach(cb => cb.checked = masterCheckbox.checked);
}

function bulkDeleteStudents() {
    const checkboxes = document.querySelectorAll('.student-checkbox:checked');
    if (checkboxes.length === 0) {
        showNotification('Խնդրում ենք նշել գոնե մեկ աշակերտ', 'warning');
        return;
    }

    if (confirm(`Վստա՞հ եք, որ ուզում եք ջնջել նշված ${checkboxes.length} աշակերտներին:`)) {
        const grade = document.getElementById('teacherClassSelect').value;
        
        checkboxes.forEach(cb => {
            const studentId = cb.getAttribute('data-student-id');
            appState.studentsData[grade] = appState.studentsData[grade].filter(s => s.id !== studentId);
        });

        localStorage.setItem('schoolStudents', JSON.stringify(appState.studentsData));
        loadClassData();
        showNotification('Աշակերտները հաջողությամբ ջնջվեցին', 'success');
    }
}

function sendReportsToEmail() {
    const grade = document.getElementById('teacherClassSelect').value;
    if (!grade || !appState.studentsData[grade]) {
        showNotification('Տվյալներ չկան ուղարկելու համար', 'error');
        return;
    }

    const students = appState.studentsData[grade];
    let reportContent = `Հաշվետվություն: ${grade}-րդ դասարան\n`;
    reportContent += `Ամսաթիվ: ${new Date().toLocaleDateString('hy-AM')}\n\n`;

    students.forEach(s => {
        let avg = 0;
        const subjs = Object.keys(s.subjects || {}).length;
        if (subjs > 0) {
            avg = Object.values(s.subjects).reduce((a, b) => a + b.percentage, 0) / subjs;
        }
        reportContent += `${s.firstName} ${s.lastName}: Միջինը՝ ${avg.toFixed(1)}% (${subjs} առարկա)\n`;
    });

    sendEmailWithContent(`${grade}-րդ դասարանի առաջադիմություն`, reportContent);
}

function teacherLogout() {
    appState.currentTeacher = null;
    localStorage.removeItem('currentTeacher');
    document.getElementById('teacherDashboard').classList.add('hidden');
    document.getElementById('authScreen').classList.remove('hidden');
    showNotification('Դուք դուրս եկաք համակարգից', 'info');
}

function startSubject(subjectName) {
    console.log('Starting subject:', subjectName);
    
    // Make sure student is logged in
    if (!appState.currentStudent) {
        showNotification('Խնդրում եմ մուտք գործեք', 'error');
        return;
    }
    
    const grade = appState.currentStudent.grade;
    console.log('Current grade:', grade);
    
    // Check if questions exist for this subject
    if (!gameData.questionsDatabase[grade] || 
        !gameData.questionsDatabase[grade][subjectName]) {
        showNotification('Այս առարկայի համար հարցեր չկան', 'error');
        console.error('No questions found for:', grade, subjectName);
        return;
    }
    
    appState.currentSubject = subjectName;
    appState.currentQuestions = getRandomQuestions(subjectName, 10);
    appState.currentQuestionIndex = 0;
    appState.score = 0;
    appState.answers = [];
    
    // Hide dashboard and show question screen
    const studentDashboard = document.getElementById('studentDashboard');
    const questionScreen = document.getElementById('questionScreen');
    
    if (studentDashboard) studentDashboard.classList.add('hidden');
    if (questionScreen) questionScreen.classList.remove('hidden');
    
    // Display first question
    displayQuestion();
}

function getRandomQuestions(subject, count) {
    const grade = appState.currentStudent.grade;
    const questions = gameData.questionsDatabase[grade][subject];
    
    if (!questions || questions.length === 0) {
        console.error('No questions found');
        return [];
    }
    
    // Shuffle questions and take first 'count' ones
    const shuffled = [...questions];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    return shuffled.slice(0, count);
}
function displayQuestion() {
    // Check if questions exist
    if (!appState.currentQuestions || appState.currentQuestions.length === 0) {
        console.error('No questions loaded');
        showNotification('Հարցեր չեն բեռնվել', 'error');
        return;
    }
    
    const question = appState.currentQuestions[appState.currentQuestionIndex];
    if (!question) {
        console.error('Question not found at index:', appState.currentQuestionIndex);
        return;
    }
    
    // Get DOM elements
    const questionSubject = document.getElementById('questionSubject');
    const questionCounter = document.getElementById('questionCounter');
    const questionContainer = document.getElementById('questionContainer');
    const optionsGrid = document.getElementById('optionsGrid');
    const submitBtn = document.getElementById('submitBtn');
    
    // Update header
    if (questionSubject) {
        questionSubject.textContent = appState.currentSubject;
    }
    
    if (questionCounter) {
        questionCounter.textContent = `Հարց ${appState.currentQuestionIndex + 1} / ${appState.currentQuestions.length}`;
    }
    
    // Build question HTML
    let questionHTML = `<div class="question-text">${question.question}</div>`;
    
    // Add image if exists
    if (question.image) {
        questionHTML += `
            <div class="question-image">
                <img src="${question.image}" alt="Question image" style="max-width: 100%; border-radius: 10px;">
            </div>
        `;
    }
    
    // Display question text
    if (questionContainer) {
        questionContainer.innerHTML = questionHTML;
    }
    
    // Display options
    if (optionsGrid) {
        optionsGrid.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            optionDiv.onclick = () => selectOption(index);
            optionDiv.innerHTML = `
                <div class="option-number">${String.fromCharCode(65 + index)}</div>
                <div>${option}</div>
            `;
            optionsGrid.appendChild(optionDiv);
        });
    }
    
    // Enable submit button
    if (submitBtn) {
        submitBtn.disabled = true;
    }
    
    // Question speaking disabled - no sound
}
function selectOption(index) {
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[index].classList.add('selected');
    
    appState.answers[appState.currentQuestionIndex] = index;
    document.getElementById('submitBtn').disabled = false;
}

function submitAnswer() {
    const question = appState.currentQuestions[appState.currentQuestionIndex];
    const selectedAnswer = appState.answers[appState.currentQuestionIndex];
    const isCorrect = selectedAnswer === question.correct;
    
    const options = document.querySelectorAll('.option');
    options.forEach((opt, index) => {
        opt.onclick = null;
        if (index === question.correct) {
            opt.classList.add('correct');
        } else if (index === selectedAnswer && !isCorrect) {
            opt.classList.add('incorrect');
        }
    });
    
    if (isCorrect) {
        appState.score += question.points || 1;
        // Success sound disabled
    } else {
        // Error sound disabled
    }
    
    document.getElementById('submitBtn').disabled = true;
    
    setTimeout(() => {
        if (appState.currentQuestionIndex < appState.currentQuestions.length - 1) {
            appState.currentQuestionIndex++;
            displayQuestion();
        } else {
            finishSubject();
        }
    }, 2000);
}

function finishSubject() {
    const percentage = (appState.score / appState.currentQuestions.length) * 100;
    
    if (!appState.currentStudent.subjects) {
        appState.currentStudent.subjects = {};
    }
    
    appState.currentStudent.subjects[appState.currentSubject] = {
        percentage,
        correct: appState.score,
        total: appState.currentQuestions.length,
        completed: (appState.currentStudent.subjects[appState.currentSubject]?.completed || 0) + 1
    };
    
    localStorage.setItem('currentStudent', JSON.stringify(appState.currentStudent));
    
    showNotification(
        `${appState.currentSubject}՝ ${percentage.toFixed(1)}% (${appState.score}/${appState.currentQuestions.length})`,
        percentage >= 60 ? 'success' : 'warning'
    );
    
    document.getElementById('questionScreen').classList.add('hidden');
    showStudentDashboard();
}

function backToSubjects() {
    document.getElementById('questionScreen').classList.add('hidden');
    showStudentDashboard();
}

// Teacher Functions
function teacherLogin() {
    const email = document.getElementById('teacherEmail').value;
    const password = document.getElementById('teacherPassword').value;
    
    const teacher = gameData.teachers[email];
    
    if (teacher && (teacher.password === password || teacher.password === '')) {
        appState.currentTeacher = teacher;
        localStorage.setItem('currentTeacher', JSON.stringify(teacher));
        showTeacherDashboard();
        showNotification(`Բարև ${teacher.name}`, 'success');
    } else {
        showNotification('Սխալ էլ. փոստ կամ գաղտնաբառ', 'error');
    }
}

function showTeacherDashboard() {
    document.getElementById('authScreen').classList.add('hidden');
    document.getElementById('teacherDashboard').classList.remove('hidden');
    
    loadStudentsData();
    setupTeacherClassSelect();
    loadClassData();
}

function loadStudentsData() {
    const savedData = localStorage.getItem('schoolStudents');
    if (savedData) {
        appState.studentsData = JSON.parse(savedData);
    }
}

function setupTeacherClassSelect() {
    const classSelect = document.getElementById('teacherClassSelect');
    classSelect.innerHTML = '<option value="">Ընտրեք դասարանը</option>';
    
    appState.currentTeacher.classes.forEach(grade => {
        const option = document.createElement('option');
        option.value = grade;
        option.textContent = `${grade}-րդ դասարան`;
        classSelect.appendChild(option);
    });
    
    classSelect.onchange = loadClassData;
}

function loadClassData() {
    const grade = document.getElementById('teacherClassSelect').value;
    if (!grade) return;
    
    const students = appState.studentsData[grade] || [];
    displayClassStats(students);
    displayStudentsList(students);
}

function displayClassStats(students) {
    const totalStudents = students.length;
    const subjectStats = {};
    
    students.forEach(student => {
        if (student.subjects) {
            Object.entries(student.subjects).forEach(([subject, data]) => {
                if (!subjectStats[subject]) {
                    subjectStats[subject] = { total: 0, count: 0 };
                }
                subjectStats[subject].total += data.percentage;
                subjectStats[subject].count++;
            });
        }
    });
    
    const statsContainer = document.getElementById('classStats');
    statsContainer.innerHTML = `
        <div class="stat-card">
            <div class="value">${totalStudents}</div>
            <div>Ընդհանուր աշակերտ</div>
        </div>
    `;
    
    Object.entries(subjectStats).forEach(([subject, stats]) => {
        const avg = stats.count > 0 ? stats.total / stats.count : 0;
        const statCard = document.createElement('div');
        statCard.className = 'stat-card';
        statCard.innerHTML = `
            <div class="value">${avg.toFixed(1)}%</div>
            <div>${subject}</div>
        `;
        statsContainer.appendChild(statCard);
    });
}

function displayStudentsList(students) {
    const studentsList = document.getElementById('studentsList');
    studentsList.innerHTML = '';
    
    if (students.length === 0) {
        studentsList.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">Այս դասարանում դեռ աշակերտներ չկան</p>';
        return;
    }
    
    students.forEach(student => {
        let avgPercentage = 0;
        let subjectCount = 0;
        
        if (student.subjects) {
            Object.values(student.subjects).forEach(data => {
                avgPercentage += data.percentage;
                subjectCount++;
            });
        }
        
        avgPercentage = subjectCount > 0 ? (avgPercentage / subjectCount) : 0;
        
        const studentRow = document.createElement('div');
        studentRow.className = 'student-row';
        studentRow.innerHTML = `
            <div class="student-avatar-small">
                <img src="${student.photo || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iNTAiIGZpbGw9IiM0MzYxZWUiLz48cGF0aCBkPSJNNTAgNTVDNjEuNTk4IDU1IDcxIDQ1LjU5OCA3MSAzNEM3MSAyMi40MDIgNjEuNTk4IDEzIDUwIDEzUzI5IDIyLjQwMiAyOSAzNGMwIDExLjU5OCA5LjQwMiAyMSAyMXoiIGZpbGw9IndoaXRlIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSI3MCIgcj0iMjUiIGZpbGw9IndoaXRlIi8+PC9zdmc+'}" alt="${student.firstName}">
            </div>
            <div style="flex: 1;">
                <strong>${student.firstName} ${student.lastName}</strong>
                <div style="color: #666; font-size: 0.9em;">ID: ${student.id} | ${student.grade}-րդ դասարան</div>
            </div>
            <div style="text-align: right;">
                <div style="font-weight: bold; color: ${avgPercentage >= 60 ? '#06D6A0' : '#EF476F'}">${avgPercentage.toFixed(1)}%</div>
                <div style="font-size: 0.9em; color: #666;">${Object.keys(student.subjects || {}).length} առարկա</div>
                <div style="display: flex; gap: 5px; margin-top: 5px;">
                    <input type="checkbox" class="student-checkbox" data-student-id="${student.id}" data-grade="${student.grade}" 
                        style="margin: 0; padding: 0;">
                </div>
            </div>`;
        
        studentsList.appendChild(studentRow);
    });
}

function sendEmailWithContent(subject, content) {

    try {
        const maxContentLength = 1800;
        let simplifiedContent = content;
        
        if (content.length > maxContentLength) {
            simplifiedContent = content.substring(0, maxContentLength - 100) + 
                '\n\n... (հաշվետվությունը կրճատվեց չափի պատճառով)\n' +
                'Լրիվ հաշվետվությունը տեսնում եք կոնսոլում (F12) կամ սեղմեք Ctrl+P տպելու համար';
        }
        
        const email = 'aren.gasparyan4@tumo.org';
        const encodedSubject = encodeURIComponent(subject);
        const encodedContent = encodeURIComponent(simplifiedContent);

        const mailtoLink = `mailto:${email}?subject=${encodedSubject}&body=${encodedContent}`;

        window.location.href = mailtoLink;
 

        showNotification('Էլ. փոստի հավելվածը բացվեց, խնդրում եմ սեղմեք Ուղարկել', 'info');
        
    } catch (error) {
        console.error('Email sending failed:', error);
        showNotification('Էլ. փոստի ուղարկումը ձախողվեց', 'error');
    }
}

function showAuthScreen() {
    document.getElementById('cameraScreen').classList.add('hidden');
    document.getElementById('studentDashboard').classList.add('hidden');
    document.getElementById('questionScreen').classList.add('hidden');
    document.getElementById('teacherDashboard').classList.add('hidden');
    document.getElementById('authScreen').classList.remove('hidden');
    
    if (Webcam) Webcam.reset();
}

window.onclick = function(event) {
    const searchModal = document.getElementById('searchModal');
    const aiModal = document.getElementById('aiChatModal');
    const faceIDModal = document.getElementById('faceIDModal');
    const faceIDVerificationModal = document.getElementById('faceIDVerificationModal');
    
    if (event.target == searchModal) searchModal.style.display = 'none';
    if (event.target == aiModal) aiModal.style.display = 'none';
    if (event.target == faceIDModal) closeFaceIDModal();
    if (event.target == faceIDVerificationModal) closeFaceIDVerificationModal();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check for logged in user
    const savedStudent = localStorage.getItem('currentStudent');
    const savedTeacher = localStorage.getItem('currentTeacher');
    
    if (savedStudent) {
        appState.currentStudent = JSON.parse(savedStudent);
        showStudentDashboard();
    } else if (savedTeacher) {
        appState.currentTeacher = JSON.parse(savedTeacher);
        showTeacherDashboard();
    }
    
    // Load questions database
    loadQuestionsDatabase();
});

// Add this function to handle sending reports to email
function sendReportsToEmail() {
    const subject = 'Աշակերտների հաշվետվություն';
    const content = 'Այստեղ պետք է լինի աշակերտների հաշվետվության բովանդակությունը';
    sendEmailWithContent(subject, content);
}

sendEmailBtn.addEventListener('click', sendReportsToEmail)