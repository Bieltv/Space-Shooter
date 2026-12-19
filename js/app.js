const GAME_PATCH_RELEASE_AT = Date.parse("2026-12-01T00:00:00-03:00");
const GAME_VERSION_12_RELEASE_AT = Date.parse("2027-01-01T00:00:00-03:00");
const SCHEDULED_UPDATE_START_AT = Date.parse("2026-12-31T23:00:00-03:00");
const SCHEDULED_UPDATE_END_AT = Date.parse("2027-01-01T02:00:00-03:00");
const GAME_VERSION_BEFORE_PATCH = "1.0.15";
const GAME_VERSION_AFTER_PATCH = "1.1.7.6";
const GAME_VERSION_12 = "1.2";
const RANKED_RELEASE_VERSION = "1.2";
const DEVELOPMENT_VERSION = "1.2";
const VERSION_12_PROFILE_FRAME_IDS = new Set(["sol_e_terra", "solar_earth_banner"]);
const SAO_PAULO_TIME_ZONE = "America/Sao_Paulo";
const SAO_PAULO_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: SAO_PAULO_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});
const LOGIN_EVENT_DAY_MS = 24 * 60 * 60 * 1000;
const DAILY_SCORE_TARGET = 90_000;
const RANKED_WEEKLY_MISSIONS = Object.freeze([
  { id: "play-one", metric: "matches", goal: 1, reward: 100, title: "rankedMissionPlayOne" },
  { id: "play-five", metric: "matches", goal: 5, reward: 500, title: "rankedMissionPlayFive" },
  { id: "score-3500", metric: "score", goal: 3500, reward: 1500, title: "rankedMissionScore3500" },
  { id: "score-15000", metric: "score", goal: 15000, reward: 4000, title: "rankedMissionScore15000" }
]);
const DAILY_SCORE_REWARD = 4_500;
const CREATOR_BADGE_ID = "creator-official";
const ACCUMULATION_BADGE_TARGETS = {
  "collect-10-epic": 10,
  "collect-5-legendary": 5,
  "collect-30-rare": 30,
  "collect-100-common": 100,
  "collect-200-uncommon": 200
};

const translations = {
  "pt-BR": {
    devModeVersionLabel: "DEV · VERSÃO 1.2",
    battlePassCollectionSetting: "Passes no perfil",
    battlePassCollectionSettingHint: "Mostre no seu perfil o histórico dos passes. Os adquiridos aparecem em dourado e os demais em prata.",
    battlePassCollectionVisibility: "Exibir passes no meu perfil",
    battlePassCollectionSaved: "Preferência de exibição dos passes salva.",
    profilePasses: "Passes de batalha",
    profilePassOwned: "Passe Ouro adquirido",
    profilePassUnowned: "Passe Ouro não adquirido",
    solarPassTokens: "Fichas solares",
    passRewardProfileFrame: "Banner: {name}",
    passPresaleTempestCopy: "Conjunto Tempest azul-neon, Passe Ouro e 15 níveis do Passe O Sol.",
    passPresaleTempestReward: "Inclui o conjunto Tempest completo e 300 diamantes de volta.",
    passPresaleTempestBuy: "Comprar pré-venda Tempest",
    releaseNotesKicker1176: "ATUALIZAÇÃO 1.1.7.6",
    releaseNotesKicker12: "ATUALIZAÇÃO 1.2",
    releaseNotesEvent12: "Evento Neon Solar: 20 recompensas em 25 dias, sem perder progresso por dias ausentes.",
    releaseNotesSkills12: "Cartas universais evoluem Meu Último Suspiro até o nível 13 e ampliam sua duração.",
    releaseNotesDrops12: "Luck Drops e caixas podem conceder cartas de habilidade, de 1 a 100 por prêmio.",
    releaseNotesBalance1176: "Balanceamento Neon 01: chefes, kamikazes e projéteis teleguiados foram ajustados pelos níveis das evoluções.",
    releaseNotesCombat1175: "Inimigos podem alcançar 500 px/s; card com progresso do ranking casual e das fases de evento.",
    releaseNotesFrames1175: "Texturas de Sol & Terra e Andrômeda atualizadas; banners continuam reservados para a versão 1.2.",
    debug: "Depuração", menuOpen: "Abrir menu", menuClose: "Fechar menu",
    tagline: "UM SHOOTER DE OUTRA GALÁXIA", subtitle: "O vazio está chamando. Você vai responder?",
    play: "Jogar", trainingMode: "Treinamento", trainingHint: "Treine com sua nave e suas skins. Você não perde vida nem progresso.", trainingShield: "Testar escudo", trainingTripleShot: "Testar tiro triplo", trainingExit: "Sair do treinamento", trainingHits: "Alvos atingidos: {count}", credits: "Créditos", creditsKicker: "EQUIPE DO JOGO", creditsIdeas: "Diretora de ideias", creditsProgrammers: "Programadores principais", creditsArt: "Design gráfico", creditsDirector: "Diretor geral",
    devModeTitle: "Versão de desenvolvimento", devModeHint: "Ative a interface DEV para testar a versão 1.2. O progresso de teste não será salvo na sua conta.", devModeEnable: "Ativar versão DEV", devModeDisable: "Voltar para a versão normal", devModeBanner: "VERSÃO DE DESENVOLVIMENTO · PROGRESSO NÃO É SALVO", devModeExit: "Sair do DEV", devModeDenied: "A versão DEV requer uma sessão ADM ativa, concedida automaticamente às Contas ADM.", devModeEnabledToast: "Versão DEV 1.2 ativada. Progresso de teste não será salvo.", devModeDisabledToast: "Versão convencional restaurada.", devBugReportLabel: "Relatar um bug", devBugReportPlaceholder: "Descreva o que aconteceu e como reproduzir.", devBugReportExport: "Exportar relatório", devBugReportSaved: "Relatório de bug exportado.",
    rankedModeEnter: "Modo Liga NEON", rankedModeReturn: "Modo normal", rankedSeason: "TEMPORADA 2", rankedTitle: "Liga NEON", rankedShieldHint: "Toque no escudo para ver as recompensas", rankedRewards: "Recompensas das ligas", rankedRewardsHint: "Alcance uma divisão para desbloquear as recompensas da temporada.", rankedRewardsEarned: "{count} nova(s) recompensa(s) da Liga NEON desbloqueada(s)!", rankedGlobalUnlock: "Top Global liberado ao alcançar 3.400 troféus.", rankedTrophies: "Troféus", rankedPlay: "Jogar ranqueado", rankedNational: "Top Nacional", rankedGlobal: "Top Global", rankedProfilePrivacy: "Exibir Liga NEON no perfil", rankedProfilePrivacyHint: "Patente, troféus e histórico da temporada ficam ocultos para outras pessoas até você permitir.", rankedProfileVisibility: "Exibir patente, troféus e histórico no meu perfil", rankedHistoryTitle: "Histórico de temporadas", rankedHistorySeason: "Temporada {number}", rankedHistoryEmpty: "Nenhuma temporada concluída ainda.", rankedHistoryEntry: "{season} · Nacional: {national}º · Global: {global}º · {trophies} troféus", rankedWeeklyTitle: "Missões ranqueadas da semana", rankedWeeklyHint: "Conclua partidas e metas de pontuação para ganhar moedas. As missões reiniciam junto com a semana ranqueada.", rankedMissionPlayOne: "Jogue 1 partida ranqueada", rankedMissionPlayFive: "Jogue 5 partidas ranqueadas", rankedMissionScore3500: "Some 3.500 pontos em partidas ranqueadas", rankedMissionScore15000: "Some 15.000 pontos em partidas ranqueadas", rankedMissionProgressMatches: "{current} / {goal} partidas", rankedMissionProgressScore: "{current} / {goal} pontos", rankedMissionCompleted: "Concluída", rankedMissionReward: "+{amount} moedas", rankedMissionsRewarded: "{count} missão(ões) ranqueada(s) concluída(s): +{amount} moedas.", rankedRewardSkin: "Skin", rankedRewardBadge: "Emblema", rankedRewardCharge: "Carga de habilidade", rankedRewardDivision: "Divisão {name}", runSummaryTitle: "Resumo da partida", runSummaryScore: "Pontuação", runSummaryRecord: "Recorde pessoal", runSummaryCoins: "Neon-moedas conquistadas", runSummaryPassTokens: "Fichas do Passe conquistadas", runSummaryPassLevel: "Nível do Passe", runSummaryTrophies: "Troféus conquistados", runSummaryTrophyTotal: "Total de troféus", runSummaryEvent: "Progresso do evento", runSummaryEventPoints: "Pontos nesta partida", runSummaryEventTotal: "Progresso total", runSummaryEventMilestones: "Metas de pontuação concluídas nesta partida", runSummaryEventMilestonesValue: "{completed} de {total}", profileFrames: "Molduras de perfil", profileFramesHint: "Escolha uma moldura desbloqueada para o seu perfil.",
    settings: "Configurações", skins: "Skins", store: "Loja", missions: "Missões", evolution: "Evolução", battlePass: "Passe do Néon", exit: "Sair",
    battlePassHint: "Colete fichas que caem durante as partidas para avançar até o nível 40.",
    passSeasonEndsIn: "Até o fim da temporada: {time}",
    passSeasonCountdownFormat: "{days}d {hours}h {minutes}min {seconds}s",
    passSeasonEnded: "Esta temporada terminou.",
    rankedSeasonStartsIn: "A temporada começa em: {time}",
    rankedSeasonEndsIn: "A temporada termina em: {time}",
    rankedSeasonCountdownFormat: "{days}d {hours}h {minutes}min {seconds}s",
    battlePassUnavailable: "O Passe do Néon estará disponível em 1º de dezembro.",
    passDropAcquired: "Você ganhou uma Luck Drop do Passe. Ela foi guardada no Cofre.",
    battlePassLevel: "Nível do passe", battlePassTokens: "Fichas", battlePassPremium: "Passe Neon Ouro",
    battlePassBuy: "Desbloquear Ouro", battlePassOpenDrop: "Abrir Luck Drop do passe",
    battlePassMaxLevel: "Nível máximo alcançado. Você já desbloqueou todas as recompensas.",
    battlePassExtrasTitle: "EXTRAS",
    battlePassExtrasHint: "No nível 40, a cada 15 fichas você recebe uma recompensa aleatória.",
    battlePassExtrasProgress: "{current} / {required} fichas",
    battlePassExtraCoins: "Extra do Passe: +{amount} Neon-moedas.",
    battlePassExtraCharges: "Extra do Passe: +{amount} carga(s) para {ability}.",
    battlePassExtraCards: "Extra do Passe: +{amount} cartas de habilidade.",
    battlePassVoucherActivate: "Ativar vale do Passe · {count}",
    battlePassVoucherStored: "Vale do Passe guardado para uma próxima temporada.",
    passUnlockedTitle: "Desbloqueado!",
    passUnlockedCopy: "A trilha Ouro está pronta.",
    battlePassPremiumActive: "Trilha Ouro desbloqueada",
    battlePassPurchaseTitle: "Desbloquear a trilha Ouro por 450 diamantes?",
    battlePassPurchased: "Passe Ouro desbloqueado! Recompensas liberadas foram entregues.",
    battlePassInsufficientDiamonds: "Você precisa de 450 diamantes para desbloquear a trilha Ouro.",
    battlePassDropResultSkin: "Luck Drop do passe: {name} ({rarity}).",
    battlePassDropResultCoins: "Luck Drop do passe: +{amount} Neon-moedas.",
    battlePassDropEmpty: "Você já possui as skins disponíveis. Recompensa: 500 Neon-moedas.",
    battlePassLevelUp: "Nível {level} do Passe do Néon desbloqueado!",
    battlePassLevelUpWithDrop: "Nível {level} desbloqueado! A Luck Drop foi guardada no Cofre.",
    passTrackFree: "PRATA · GRÁTIS", passTrackGold: "OURO · PREMIUM",
    passLevelLabel: "Nível {level}",
    passRewardDrop: "Luck Drop exclusivo", passRewardCharge: "1 carga de habilidade",
    passRewardCoins: "{amount} Neon-moedas", passRewardEmpty: "Sem recompensa",
    passRewardSkin: "Skin: {name}", passRewardLocked: "Recompensa bloqueada",
    passRewardStartingCharge: "{amount} carga(s) inicial(is) · {ability}",
    passRewardSkinTrial: "Teste de 14 dias: {name}", passRewardNameColor: "Cor do nome: {name}",
    passRewardUnlocked: "Desbloqueada", passRewardReceived: "Recebida",
    passNextLevel: "Próximo nível: {level}", passProgress: "{current} / {required} fichas",
    passPremiumLocked: "Desbloqueie Ouro para receber esta recompensa.",
    startingSkills: "Habilidade inicial", startingSkillsHint: "Cada habilidade tem suas próprias cargas. A carga escolhida será consumida ao iniciar.",
    startWithoutSkill: "Jogar sem habilidade",
    startingSkillShop: "Cargas de habilidades iniciais", startingSkillShopHint: "Compre cargas para escolher uma habilidade antes da partida.",
    buyOneCharge: "Comprar x1", buyTenCharges: "Comprar x10", chargePrice: "{amount} moedas",
    chargesPurchased: "{amount} cargas adicionadas para {ability}.",
    missionDrops: "Luck Drops de missão", openMissionDrop: "Abrir Luck Drop", openVault: "Abrir Cofre",
    dailyChallengeKicker: "DESAFIO DIÁRIO", dailyScoreTitle: "Corrida dos 90 mil",
    dailyScoreHint: "Some 90.000 pontos em partidas hoje para receber 4.500 Neon-moedas.",
    dailyScoreReward: "Recompensa: 4.500 moedas", dailyScoreReset: "O progresso reinicia à meia-noite, no horário de Brasília.",
    dailyScoreComplete: "Desafio concluído! +4.500 Neon-moedas.",
    missionDropCoinsReward: "Luck Drop de missão: {amount} Neon-moedas.",
    missionDropChargesReward: "Luck Drop de missão: {amount} cargas de {ability}.",
    missionDropNoCredits: "Conclua as seis missões diárias para ganhar uma Luck Drop.",
    vault: "Cofre", vaultHint: "Guarde suas Luck Drops e pacotes para abrir quando quiser.",
    vaultItems: "Itens guardados", vaultEmpty: "Nenhuma caixa ou pacote guardado.", vaultOpen: "Abrir selecionado",
    vaultOpenNow: "Abrir agora", vaultLater: "Guardar para depois",
    vaultAcquireTitle: "Item recebido", vaultAcquireCopy: "Você recebeu {item}. Quer abrir agora ou guardar no Cofre?",
    vaultResultsTitle: "Recompensas recebidas", vaultWeeklyDrop: "Luck semanal {week}",
    vaultLuckDrop: "Luck Drop", vaultMissionDrop: "Luck Drop de missão",
    vaultLuckDayDrop: "Luck Day",
    vaultPassDrop: "Luck Drop do Passe", vaultSpecialBox: "Caixa Especial",
    vaultWelcomePack: "Pacote Inicial", vaultUnknownRarity: "Raridade definida ao abrir",
    vaultPackContents: "Conteúdo do pacote", vaultDrawOdds: "Possíveis recompensas", vaultSkinPreview: "Skin: {name}",
    vaultCoinsPreview: "+{amount} Neon-moedas", vaultDiamondsPreview: "+{amount} diamantes",
    vaultOddsPreview: "{odds}% de chance",
    vaultChargesPreview: "{amount} carga(s) de habilidade",
    vaultItemCount: "X{amount}", vaultSpecialBoxUnavailable: "A Caixa Especial não está disponível agora.",
    dropInfo: "Informações", dropInfoTitle: "Conteúdo e chances", skinPreview: "PRÉVIA DA SKIN",
    starsDropTitle: "As Estrelas", specialBoxTitle: "Caixa Especial",
    missionDropSection: "Luck Drop das missões", paidDropSection: "Luck Drop da loja",
    dropOddsSummary: "{reward} · {odds}% de chance",
    dropChargeOdds: "{amount} carga(s) de habilidade (sorteada entre as três habilidades)",
    dropPaidSkinOdds: "{rarity}: {odds}%",
    goldShieldRotation: "Rotação do escudo estrela dourada",
    rotateShield: "Girar o escudo durante a partida",
    soundEffects: "Efeitos sonoros", soundEffectsHint: "Ativa os sons dos menus, da roleta e das partidas.",
    music: "Música", musicHint: "Escolha entre as trilhas disponíveis na Jukebox; prévias de 15 segundos começam no meio da faixa.",
    musicVolume: "Volume", muteMusic: "Silenciar música", unmuteMusic: "Ativar música",
    musicTrack: "Faixa",
    musicTrackAll: "Alternar faixas disponíveis",
    musicTrackNatal1: "Natal Neon",
    musicTrackNatal2: "Neon Natalino",
    musicTrackNatal3: "Corrida Neon",
    musicTrackLoop: "Looping",
    openJukebox: "Jukebox",
    jukeboxTitle: "Jukebox",
    jukeboxHint: "Ouça uma prévia de 15 segundos antes de escolher uma faixa.",
    jukeboxPreview: "Ouvir prévia · 15 s",
    jukeboxSelect: "Selecionar faixa",
    jukeboxSelected: "Faixa selecionada",
    jukeboxPreviewCode: "Prévia de atualização para ADM",
    jukeboxPreviewCodeHint: "Digite NEONCLA para testar faixas da atualização 1.2.",
    jukeboxPreviewCodeActivate: "Ativar prévia",
    jukeboxPreviewCodeDenied: "O código de teste está disponível apenas para contas ADM.",
    scoreAnimation: "Animação da pontuação",
    scoreAnimationSmooth: "Suave",
    scoreAnimationOff: "Desativada",
    musicUnsupported: "Este navegador não oferece suporte à reprodução da música.",
    musicPlaybackError: "Não foi possível reproduzir a música:",
    peopleCompetition: "Pessoas", aiCompetition: "IA",
    player: "Jogador", anonymousPlayer: "Jogador",
    weeklyPrizesGranted: "Recompensas da disputa da semana passada entregues.",
    weeklyPrizeError: "Não foi possível calcular as recompensas semanais:",
    medals: "Medalhas", medalGold: "Medalha de Ouro", medalSilver: "Medalha de Prata",
    medalBronze: "Medalha de Bronze", medalForWeek: "Ranking semanal",
    medalModalityPlayers: "Pessoas", medalModalityAi: "IA", medalModalityBoth: "Pessoas e IA",
    medalEarnedOn: "Conquistada em {date} · {year}", medalEmpty: "Nenhuma medalha conquistada ainda.",
    weeklyRewardsHint: "Fim da semana: top 1 recebe 15 Luck Drops e 10.000 moedas; top 2, 5 drops e 5.000; top 3, 3 drops e 2.000; top 4 e 5, 1.500 moedas.",
    weeklyPeakHint: "Cinco rivais avançam durante a semana; o mais forte pode alcançar até cinco vezes sua referência.",
    weeklyCompetitionStarts: "Semana {week} começa em {time}.",
    weeklyCompetitionEnds: "Semana {week} termina em {time}. A próxima corrida começa no domingo às 10h.",
    startingSkillChargeStatus: "Cargas disponíveis: {amount}",
    startingSkillConfirm: "Continuar", startingSkillConfirmTitle: "Confirmar habilidade?",
    startingSkillStart: "Confirmar e jogar", startingSkillCancel: "Voltar",
    startingSkillConfirmation: "Usar {ability} nesta partida? Uma carga será consumida.",
    startingSkillNoCharges: "Você não tem cargas de habilidade. Avance no Passe Neon para receber mais.",
    abilityTripleShot: "Tiro triplo", abilityTripleShotHint: "Dispara três tiros por 30 segundos.",
    abilityShield: "Escudo infinito", abilityShieldHint: "Bloqueia todo o dano por 45 segundos.",
    abilityExtraLives: "+2 vidas", abilityExtraLivesHint: "Recebe duas vidas extras, válidas por 120 segundos.",
    abilityX100: "Carga x100", abilityX100Hint: "Cada inimigo derrotado concede 300 pontos por 60 segundos.",
    comboLabel: "COMBO", comboTimer: "COMBO x{count} · {seconds}s",
    arenaEventAsteroids: "EVENTO: CHUVA DE ASTEROIDES",
    arenaEventEnergy: "EVENTO: ÁREA ENERGIZADA",
    arenaEventMinefield: "EVENTO: CAMPO MINADO",
    arenaEventLaserSweep: "EVENTO: VARREDURA LASER",
    arenaEventGravityWell: "EVENTO: VÓRTICE GRAVITACIONAL",
    arenaEventSupplyDrop: "EVENTO: SUPRIMENTOS",
    arenaEventEnemyRush: "EVENTO: INVASÃO INIMIGA",
    arenaEventComboSurge: "EVENTO: SURTO DE COMBO",
    arenaEventPlasmaRain: "EVENTO: CHUVA DE PLASMA",
    modifierOfferTitle: "ESCOLHA UM MODIFICADOR",
    modifierOfferCopy: "A partida está pausada. Escolha um bônus para esta corrida.",
    modifierOfferTimer: "Escolha em {seconds}s",
    modifierOfferAuto: "Tempo esgotado: modificador escolhido automaticamente.",
    modifierRapidFire: "Disparo veloz", modifierRapidFireHint: "Aumenta a cadência dos tiros em 18%.",
    modifierHeavyHitter: "Tiro pesado", modifierHeavyHitterHint: "Aumenta o dano dos tiros em 15%.",
    modifierExtraLife: "Vida extra", modifierExtraLifeHint: "Concede uma vida adicional nesta partida.",
    modifierShieldBattery: "Bateria de escudo", modifierShieldBatteryHint: "Recupera até 15 HP do escudo, com limite de 90.",
    modifierLongCombo: "Combo prolongado", modifierLongComboHint: "Aumenta em 2 segundos a tolerância do combo.",
    modifierScoreBoost: "Pontuação ampliada", modifierScoreBoostHint: "Concede 20% mais pontos por inimigo derrotado.",
    modifierMagnet: "Ímã de coleta", modifierMagnetHint: "Aumenta o alcance para coletar itens.",
    modifierShieldFinder: "Busca de escudos", modifierShieldFinderHint: "Aumenta a chance de inimigos deixarem escudos.",
    modifierSlowEnemies: "Inimigos lentos", modifierSlowEnemiesHint: "Reduz a velocidade dos inimigos em 15%.",
    modifierKamikazeGuard: "Blindagem antikamikaze", modifierKamikazeGuardHint: "Reduz o dano das explosões kamikaze.",
    modifierBossBreaker: "Quebra-chefes", modifierBossBreakerHint: "Causa mais dano aos chefes, após a resistência deles.",
    modifierQuickCharge: "Carga rápida", modifierQuickChargeHint: "Reduz o tempo de recarga da habilidade especial.",
    modifierTripleBurst: "Rajada tripla", modifierTripleBurstHint: "Adiciona 20s de tiros triplos, até o limite de 99s.",
    modifierBossRepair: "Reparo de chefe", modifierBossRepairHint: "Recupera uma vida ao derrotar um chefe.",
    modifierExtraLoot: "Saque extra", modifierExtraLootHint: "Aumenta as chances de obter power-ups.",
    modifierLostTreasure: "Tesouro Perdido", modifierLostTreasureHint: "Dobra as moedas obtidas ao concluir a partida.",
    powerupRegeneration: "Regeneração", powerupTemporalDistortion: "Distorção temporal",
    powerupTitanic: "Nave Titânica",
    powerupHealingCollected: "Regeneração: +{amount} vida(s)",
    powerupTemporalCollected: "Inimigos lentos por até 7s",
    powerupTitanicCollected: "Dano recebido reduzido em 50% por até 25s",
    powerupStatusTimer: "{name} · {seconds}s",
    bossNameDemolition: "Demolidor Laranja",
    reviveTitle: "Você perdeu!",
    reviveCopy: "Quer voltar para a partida?",
    revivePay: "Reviver por {amount} diamante(s)",
    reviveCancel: "Cancelar e ver resultados",
    reviveCountdown: "Tempo para decidir: {seconds}s",
    reviveInsufficientDiamonds: "Diamantes insuficientes para voltar à partida.",
    reviveInvulnerability: "INVULNERÁVEL · {seconds}s",
    abilityTimer: "{ability} · {seconds}s",
    treeEvolution: "Evolução da Árvore de Natal", treeEvolutionHint: "Visualize os três estágios e evolua com diamantes.",
    treeLevel: "Estágio {level}", treeEvolutionBuy: "Evoluir · {amount} diamantes",
    solarEvolution: "Estágios do Sol", solarEvolutionHint: "Desbloqueie novos estágios com diamantes e escolha os que já comprou.",
    solarEvolutionBuy: "Desbloquear · {amount} diamantes",
    solarEvolutionSuccess: "Sol evoluído para o estágio {level}!",
    solarEvolutionUnlocked: "Estágios desbloqueados",
    solarShieldEvolution: "Estágios da Coroa Solar",
    solarShieldEvolutionHint: "A Coroa Solar só pode usar estágios desbloqueados pela nave.",
    solarStageCommon: "Sol comum", solarStageWhite: "Sol superbranco", solarStageRedGiant: "Gigante vermelha",
    treeEvolutionCurrent: "Estágio atual", treeEvolutionComplete: "A árvore já está no estágio máximo.",
    treeEvolutionSuccess: "Árvore de Natal evoluída para o estágio {level}!",
    lightsModeTitle: "Animação do Pisca-Pisca",
    lightsModeOff: "Desligada", lightsModeFast: "Piscando rápido",
    lightsModeSlow: "Piscando devagar", lightsModeSteady: "Só ligada",
    lightsPreview: "Prévia da animação selecionada",
    insufficientDiamonds: "Diamantes insuficientes para esta evolução.",
    homeHint: "Mova o mouse ou toque para mover · Tiro automático", menuLabel: "MENU",
    tutorialReplay: "Ver tutorial", tutorialKicker: "PRIMEIROS PASSOS", tutorialTitle: "Como jogar",
    tutorialProgress: "Progresso do tutorial", tutorialStepCount: "Passo {current} de {total}",
    tutorialMovementTitle: "Mova sua nave", tutorialMovementCopy: "Mova o mouse ou arraste o dedo sobre a área da partida para controlar a nave.",
    tutorialShootingTitle: "O tiro é automático", tutorialShootingCopy: "A nave dispara sozinha a cada meio segundo. Posicione-se para acertar os inimigos e ganhar pontos.",
    tutorialPowerupsTitle: "Colete power-ups", tutorialPowerupsCopy: "Alguns inimigos deixam power-ups. Encoste neles para ativar efeitos como escudo ou tiro triplo.",
    tutorialHudTitle: "Acompanhe a partida", tutorialHudCopy: "Veja seus pontos e vidas no HUD. Quando um efeito temporário estiver ativo, o tempo restante também aparece ali.",
    tutorialPauseTitle: "Pause quando precisar", tutorialPauseCopy: "Use o botão Pausar para abrir as opções da partida. Se sua nave tiver habilidade especial, use o botão H ou a tecla H no computador.",
    tutorialPrevious: "Anterior", tutorialNext: "Próximo", tutorialSkip: "Pular tutorial",
    tutorialContinue: "Continuar", tutorialDone: "Concluir",
    neonAccounts: "NEON CONTAS", addAccount: "Adicionar conta", switchAccount: "Usar esta conta",
    accountsHint: "Guarde várias contas neste navegador e troque de perfil sem sair.",
    currentAccount: "Conta atual", switchAccountSuccess: "Conta alterada. Reiniciando para a tela inicial.",
    addAccountHint: "A autenticação atual será escondida temporariamente. Entre ou crie outra conta.",
    switchAccountCloudUnavailable: "A sessão dessa conta ainda não está disponível. Entre nela novamente.",
    treeSelectLevel: "Usar estágio {level}",
    graphics: "Gráficos", graphicsHint: "Define a quantidade de partículas e efeitos animados.",
    minimum: "Mínimo", medium: "Médio", high: "Alto", language: "Idioma",
    languageHint: "Escolha o idioma da interface.", back: "Voltar", skinsHint: "Escolha visuais para nave, escudo e tiro.",
    canvasSize: "Tamanho do canvas", canvasSizeHint: "Use uma janela ou peça tela cheia no PC.",
    windowed: "Janela", fullscreen: "Tela cheia (PC)",
    ship: "Nave", shield: "Escudo", shot: "Tiro", rarity: "Raridade", equip: "Equipar", equipped: "Equipado",
    skinSortAscending: "Organizar: raridade crescente", skinSortDescending: "Organizar: raridade decrescente",
    skinFavoriteAdd: "Favoritar skin", skinFavoriteRemove: "Remover dos favoritos",
    skinFavoritesLimit: "Você pode favoritar até 12 skins por categoria.",
    missionPopups: "Avisos de missão", missionPopupsHint: "Exibe um aviso quando uma missão for concluída.", enabled: "Ativado",
    coins: "Neon-moedas", diamonds: "Diamantes", moneyVoid: "Money-Void", walletBalance: "CARTEIRA", score: "Pontos", lives: "Vidas", pause: "Pausar", resume: "Continuar",
    inbox: "Caixa de entrada", events: "Eventos", eventsHint: "Confira os eventos ativos e os próximos eventos.",
    gameSites: "Sites do jogo", gameSitesKicker: "NEON VOID · INFORMAÇÕES",
    gameSitesHint: "Consulte os subsites oficiais com estatísticas e atualizações.",
    neonStoreSiteTitle: "Loja Neon",
    neonStoreSiteHint: "Compre diamantes e o Passe com saldo virtual; as recompensas chegam à caixa de entrada.",
    neonBankSiteTitle: "Banco Neon",
    neonBankSiteHint: "Confira seu saldo virtual e trabalhe para receber Money-Void.",
    balanceNeon01Title: "Balanceamento Neon 01",
    balanceNeon01Hint: "Vida dos chefes, dano de kamikazes e projéteis teleguiados por nível de evolução.",
    openSite: "Abrir site",
    releaseNotes: "Novidades", releaseNotesKicker: "ATUALIZAÇÃO 1.1.7.6",
    releaseNotesTitle: "Novidades da atualização", releaseNotesAdded: "Novo conteúdo",
    releaseNotesFixed: "Correções e melhorias",
    releaseNotesLoginEvent: "Evento Login NEON com 15 recompensas e emblema Nova Era.",
    releaseNotesTutorial: "Tutorial guiado para apresentar os controles e sistemas da partida.",
    releaseNotesPass: "Passe do Néon, eventos de dezembro e oferta de pré-venda.",
    releaseNotesShop: "Skins básicas por Neon-moedas e compras de caixas em lote.",
    releaseNotesMobile: "Menu mobile recolhível e HUD da partida com vidas e tempo do escudo.",
    releaseNotesVault: "Caixas de recompensa podem ficar guardadas no Cofre para abrir depois.",
    releaseNotesMusic1173: "Uma terceira música natalina chega às opções para a partida.",
    releaseNotesMenuSounds1173: "Sons próprios ao entrar no Ranking e no Cofre.",
    releaseNotesBosses: "Quatro novos chefes alternam com o chefe hexagonal em partidas casuais, ranqueadas e eventos.",
    releaseNotesKamikaze: "Bolas kamikazes avisam antes de explodir; desvie do raio de explosão para preservar vidas.",
    releaseNotesLifeBar: "A barra abaixo da nave mostra a carga do escudo e fica cinza durante a proteção inicial.",
    releaseNotesMobileHud: "No celular, saldos saem do HUD da partida e os tempos dos poderes ficam visíveis.",
    releaseNotesDiamondToken: "Em partidas casuais e ranqueadas, uma ficha pode cair a cada cinco segundos; colete-a para ganhar 10 diamantes.",
    releaseNotesSkins: "Favorite até 12 skins por categoria, organize por raridade e mantenha Vazio Neon fora da lista de desbloqueáveis.",
    diamondTokenMessageTitle: "Nova ficha de diamantes",
    diamondTokenMessageBody: "Em partidas casuais e ranqueadas, a cada 5 segundos há 1 chance em 10 de cair uma ficha. Colete-a para receber 10 diamantes.",
    diamondTokenCollected: "Ficha coletada: +{amount} diamantes!",
    diamondWalletFull: "Sua carteira de diamantes atingiu o limite.",
    bossNameHexagon: "Hexágono Rubro", bossNameSolar: "Núcleo Solar",
    bossNamePrism: "Prisma Glacial", bossNameVoid: "Bastião do Vazio", bossNameHoliday: "Chefe Natalino",
    bossNameYeti: "YETI",
    loginEventTitle: "Neon Solar", loginEventKicker: "EVENTO DE LOGIN",
    loginEventHint: "Entre em dias diferentes para resgatar 20 recompensas entre 1 e 25 de janeiro. Dias perdidos não quebram a sequência.",
    loginEventStartsIn: "O evento começa em {time}.",
    loginEventEndsIn: "O evento termina em {time}.",
    loginEventAvailableToday: "Sua recompensa de hoje está disponível!",
    loginEventNextClaim: "Próximo resgate disponível em {time}.",
    loginEventCompleted: "Você resgatou todas as recompensas do evento!",
    loginEventClosed: "O evento Login NEON terminou.",
    loginEventProgress: "Recompensas resgatadas: {claimed} / {total}",
    loginEventDay: "Dia {day}", loginEventClaim: "Resgatar",
    loginEventClaimed: "Resgatada",
    loginEventLocked: "Resgate anterior necessário",
    loginEventClaimToday: "Volte amanhã para resgatar a próxima recompensa.",
    loginEventClaimedToast: "Recompensa do Login NEON resgatada!",
    loginEventRewardError: "Este resgate não está disponível agora.",
    loginEventRewardCoins: "{amount} Neon-moedas",
    loginEventRewardDiamonds: "{amount} diamantes",
    loginEventRewardLuckDay: "Luck Day · guardada no Cofre",
    loginEventRewardBadge: "Emblema {name}",
    loginEventRewardSkillCards: "{amount} cartas de habilidade",
    loginEventBadgeUnknown: "Nova Era",
    luckDayDropResult: "Luck Day: +{amount} diamantes.",
    adminMode: "Painel ADM", adminPanel: "Painel administrativo", adminRequestSite: "Solicitar acesso ADM",
    admMode: "Conta ADM", admAccount: "Conta ADM",
    admDevHint: "Contas ADM têm acesso automático ao Painel ADM e à versão DEV.",
    admOpenAdminPanel: "Abrir Painel ADM",
    admDescription: "Sua conta tem saldo infinito e pode presentear amigos.",
    admInfiniteWallet: "Neon-moedas e diamantes: infinitos",
    admUnlockCollection: "Liberar coleção completa",
    admUnlockCollectionHint: "Desbloqueia skins, banners/molduras, emblemas e cores de nome sem alterar níveis, partidas, moedas ou diamantes.",
    admUnlockCollectionSuccess: "Coleção completa liberada.",
    admUnlockCollectionRequiresAdm: "Este recurso só está disponível no Modo ADM.",
    admUnlockCollectionUnavailable: "Os catálogos do jogo ainda não foram carregados.",
    admSeasonSkinPreview: "Prévia ADM · não desbloqueia esta skin",
    admGiftFree: "Grátis",
    admPassGiftLimit: "Passes presenteados: {sent} / 10",
    admResourceGiftLimits: "Limite por presente: 10.000 Neon-moedas ou 1.000 diamantes.",
    admActivationSuccess: "Código ADM aceito. A Conta ADM, o Painel e a versão DEV já estão disponíveis.",
    admAlreadyActive: "Esta conta já tem o modo ADM.",
    admRequiresCloud: "Entre em uma conta conectada à nuvem para ativar o modo ADM.",
    admActivationUnavailable: "A ativação ADM está indisponível. Tente novamente mais tarde.",
    adminRequestHint: "Envie uma solicitação para a conta mestre analisar.",
    secretBadge: "Emblema secreto", secretBadgeDescription: "Conquiste este emblema secreto para revelar seus detalhes.",
    giftCurrency: "Presentear moedas/diamantes",
    friendGiftHubTitle: "Central de presentes",
    friendGiftHubHint: "Escolha um presente para enviar diretamente a esta amizade.",
    giftRecipient: "Presente para {username}",
    giftCurrencyDescription: "Escolha Neon-moedas ou diamantes e defina a quantidade.",
    giftPassDescription: "Desbloqueie a trilha Ouro do Passe do Néon para esta pessoa.",
    giftCurrencySuccess: "Presente enviado para a caixa de recompensas do seu amigo.",
    friendGiftReceived: "Presente enviado por {username}.",
    diamondSkins: "Skins exclusivas", diamondSkinBuy: "Comprar por {amount} diamantes",
    diamondSkinOwned: "Adquirida", diamondSkinInsufficient: "Você não tem diamantes suficientes para esta skin.",
    diamondSkinPurchased: "Skin comprada e adicionada à sua coleção.",
    diamondCoinExchange: "Comprar moedas com diamantes",
    diamondCoinsAmount: "{amount} Neon-moedas",
    diamondCoinsBuy: "Trocar por {amount} diamantes",
    decemberOffersTitle: "Ofertas de dezembro",
    decemberOffersDates: "OFERTAS DE NATAL · 10 A 25 DE DEZEMBRO",
    decemberSeasonTitle: "Pacote de Temporada",
    decemberSeasonDescription: "15.000 Neon-moedas, até 5 níveis no Passe atual (ajustados ao espaço restante) e a nave Betelgeuse.",
    decemberGoldTitle: "Pacote Ouro",
    decemberGoldDescription: "Receba 50.000 Neon-moedas.",
    decemberGiftTitle: "Presente de Natal",
    decemberGiftDescription: "5.000 Neon-moedas, um escudo de guirlanda de folhas e disparos de folhas natalinas.",
    decemberOfferBuy: "Adquirir por {amount} diamantes",
    decemberGiftClaim: "Resgatar presente grátis",
    decemberOfferConfirm: "Confirmar oferta",
    decemberOfferInsufficient: "Diamantes insuficientes para esta oferta.",
    decemberOfferAlreadyPurchased: "Você já adquiriu este pacote.",
    decemberOfferUnavailable: "Esta oferta não está disponível agora.",
    decemberGiftClaimed: "O presente de Natal já foi resgatado nesta conta.",
    decemberOfferPurchased: "Pacote adquirido e recompensas adicionadas à conta.",
    decemberGiftReceived: "Presente de Natal resgatado! Moedas e skins adicionadas à conta.",
    decemberPassProgress: "Passe atual: nível {current}/{maximum} → {target}/{maximum}",
    decemberPassComplete: "O Passe atual já está no nível máximo.",
    decemberPassAdjusted: "A quantidade de níveis será ajustada automaticamente ao espaço restante do Passe.",
    decemberPassAtMaximum: "Seu Passe já está no máximo; as demais recompensas do pacote continuam incluídas.",
    diamondOfferPurchaseTitle: "Confirmar oferta",
    yearEndPackDescription: "Uma nave, um escudo e disparos de fogos de artifício para celebrar a chegada de 2027.",
    yearEndPackBuy: "Comprar pacote · 1.000 diamantes",
    yearEndPackUnavailable: "O Pacote Fim de Ano estará disponível de 1º de dezembro a 31 de dezembro.",
    yearEndPackOwned: "Você já possui todas as skins do Pacote Fim de Ano.",
    yearEndPackPurchased: "Pacote Fim de Ano comprado! As três skins foram adicionadas à sua coleção.",
    yearEndPackInsufficient: "Você precisa de 1.000 diamantes para comprar o Pacote Fim de Ano.",
    yearEndPackConfirm: "Comprar o Pacote Fim de Ano por 1.000 diamantes?",
    uncommonPackTitle: "Pacote Incomum",
    uncommonPackKicker: "COLEÇÃO INCOMUM",
    uncommonPackDescription: "Cinco naves, cinco escudos e cinco tiros incomuns, cada um com uma cor diferente.",
    uncommonPackBuy: "Comprar pacote",
    uncommonPackConfirm: "Comprar o Pacote Incomum por 10.000 Neon-moedas? Itens que você já possui não serão duplicados.",
    uncommonPackPurchased: "Pacote Incomum comprado! As skins que faltavam foram adicionadas à coleção.",
    uncommonPackOwned: "Você já possui todas as skins do Pacote Incomum.",
    uncommonPackInsufficient: "Você precisa de 10.000 Neon-moedas para comprar o Pacote Incomum.",
    gameVersion: "Versão do jogo",
    scheduledUpdateKicker: "ATUALIZAÇÃO DE ANO-NOVO · VERSÃO 1.2",
    scheduledUpdateTitle: "Atualização do jogo em andamento",
    scheduledUpdateCopy: "Estamos preparando o evento Neon Solar e as melhorias de habilidade da versão 1.2. O acesso será liberado ao fim da manutenção.",
    scheduledUpdateWindow: "Manutenção: 31/12/2026, 23h – 01/01/2027, 2h (horário de Brasília).",
    scheduledUpdateCountdown: "Retorno previsto em",
    masterPanel: "Painel mestre",
    masterPanelHint: "Acesso restrito à conta que administra o jogo.",
    localMigrationCountdown: "Migre sua conta para o Firebase nos próximos {time}. Depois do prazo, os dados locais desta conta serão excluídos.",
    localMigrationExpired: "O prazo de migração terminou; os dados locais desta conta foram removidos.",
    adminPanelHint: "Contas banidas podem ser reativadas nesta tela.",
    creatorAdminTitle: "Criadores oficiais de conteúdo",
    creatorAdminHint: "Busque por nome ou ID para conceder ou remover o selo de criador.",
    creatorSearch: "Buscar jogador", creatorSearchNotFound: "Jogador não encontrado.",
    creatorSearchError: "Informe um nome ou ID válido.",
    creatorGrant: "Conceder Criador Oficial", creatorRevoke: "Remover Criador Oficial",
    creatorGranted: "Selo Criador Oficial concedido. 5.000 diamantes são entregues uma única vez.",
    creatorRevoked: "Selo removido. Itens e diamantes já recebidos foram mantidos.",
    creatorAdminOnly: "Apenas administradores permanentes podem alterar o status de criador.",
    creatorStatus: "Criador Oficial de Conteúdo",
    adminPlayerActions: "Ações administrativas", giftType: "Tipo de presente",
    skinGift: "Skin",
    profileFrameGift: "Banner / moldura de perfil",
    nameColorGift: "Cor do nome",
    giftAmount: "Quantidade", sendGift: "Enviar presente",
    adminGiftReceived: "Presente enviado pelo administrador.",
    adminGiftCoins: "Presente ADM: {amount} Neon-moedas",
    adminGiftDiamonds: "Presente ADM: {amount} diamantes",
    adminGiftSkin: "Presente ADM: skin {name}",
    adminGiftProfileFrame: "Presente ADM: banner/moldura {name}",
    adminGiftBadge: "Presente ADM: emblema {name}",
    adminGiftNameColor: "Presente ADM: cor do nome {name}",
    giftSent: "Presente enviado para a caixa de entrada do jogador.",
    adminActionSuccess: "Ação administrativa concluída.",
    removeFromRanking: "Remover do ranking", banAccount: "Banir conta",
    unbanAccount: "Desbanir conta", bannedPlayers: "Contas banidas",
    refreshBanned: "Atualizar lista", noBannedPlayers: "Nenhuma conta banida.",
    adminAlreadyActive: "O modo ADM já está ativo em outro dispositivo.",
    eventsEmpty: "Nenhum evento disponível no momento.", eventStartsIn: "Começa em", eventEndsIn: "Termina em",
    eventDateRange: "Início: {start} · Término: {end}",
    viewEvent: "Ver evento", eventActive: "Evento ativo", eventUpcoming: "Em breve",
    eventLocked: "Evento agendado", eventPhase: "Fase {number}", eventDates: "{start} a {end}",
    eventScoreTargets: "Metas de pontuação", eventTargetReached: "Concluída", eventTargetPending: "Pendente",
    eventScoreSummary: "Pontuação acumulada: {score}", playEvent: "Jogar evento",
    eventBossReward: "Chefe natalino: +{score} pontos",
    eventPhaseReward: "Recompensa: {name}",
    eventYetiProgress: "Fases concluídas: {completed}/{total}",
    eventCompleted: "Você concluiu este evento!",
    runSummaryEventPhase: "Fase do evento: {phase}/{total}",
    runSummaryEventPhaseTargets: "Metas desta fase concluídas: {completed}/{total}",
    eventYetiReward: "Recompensa final: Emblema lendário Lenda do Yeti + 1.000 diamantes",
    eventYetiCompletedNoRewards: "Evento concluído! Você pode jogar novamente, mas não receberá novas recompensas.",
    eventYetiPhaseStatusComplete: "Concluída",
    eventYetiPhaseStatusCurrent: "Disponível agora",
    eventYetiPhaseStatusLocked: "Bloqueada",
    eventYetiDifficultyEasy: "Fácil",
    eventYetiDifficultyMedium: "Médio",
    eventYetiDifficultyHard: "Difícil",
    eventYetiDifficultyImpossible: "Impossível",
    eventYetiHordeCount: "{difficulty}: {count} inimigos",
    eventYetiBossInfo: "Impossível: YETI · {health} de vida",
    eventYetiPhaseReward: "Emblema lendário Lenda do Yeti + 1.000 diamantes",
    eventYetiStageHorde: "Fase {phase} · {difficulty}",
    eventYetiStageBoss: "Fase {phase} · Impossível — YETI",
    eventYetiEnemiesDefeated: "{defeated}/{target} inimigos derrotados",
    eventYetiBossHealth: "{health}/{maximum} de vida",
    eventYetiBossDefeated: "YETI derrotado! Fase concluída.",
    eventYetiPhaseCompleted: "Fase {phase} do evento concluída.",
    eventYetiRewardGranted: "Evento concluído! Emblema lendário e +{amount} diamantes.",
    eventYetiPhaseProgress: "Fases concluídas: {completed}/{total}",
    eventYetiPhaseWon: "YETI derrotado — fase concluída.",
    eventYetiPhaseLost: "Fase não concluída; tente novamente.",
    eventGameOverCopy: "Pontuação acumulada do evento: {score}",
    eventNotAvailable: "Este evento não está disponível para jogar agora.",
    eventTicketReward: "Recompensa: {amount} Neon Tickets",
    closeCallProgress: "Fases concluídas: {completed}/{total}",
    closeCallSegment: "Fase {phase} · Parte {segment}/2",
    closeCallTimeLeft: "Tempo restante: {seconds}s",
    closeCallIntro: "Uma vida. Horda infinita a 500 px/s. Inimigos comuns perseguem você apenas de perto; kamikazes perseguem sempre.",
    closeCallChoiceTitle: "Escolha um power-up para a próxima parte",
    closeCallChoiceTimer: "Escolha em até {seconds}s",
    closeCallChoiceUsed: "Já usado nesta tentativa",
    closeCallRestorePowerUp: "Restaurar por uma escolha · {amount} diamantes",
    closeCallPowerUpSelected: "{name} ativado para esta parte.",
    closeCallPowerUpDamageReduction: "Redução de dano",
    closeCallRetryWait: "Nova tentativa em {time}, ou pague {amount} diamantes para voltar ao início da fase.",
    closeCallRetryReady: "Você pode tentar novamente do início desta fase.",
    closeCallRetryPay: "Tentar agora · {amount} diamantes",
    closeCallRetryPaid: "Nova tentativa liberada. Recomeçando a fase.",
    closeCallRetryInsufficient: "Você precisa de {amount} diamantes para tentar agora.",
    closeCallCompleted: "Evento concluído · habilidade Meu Último Suspiro desbloqueada.",
    closeCallFinalReward: "Recompensa final: emblema lendário Último Guerreiro + habilidade Meu Último Suspiro",
    closeCallPhaseStart: "Fase {phase} iniciada. Sobreviva às duas partes.",
    closeCallNoPowerUps: "Todas as escolhas foram usadas. A próxima parte começará sem power-up.",
    lastBreathTitle: "Meu Último Suspiro",
    lastBreathDescription: "Quando suas vidas normais acabam, você ganha vidas brancas extras. A habilidade começa com 30 segundos e ganha 4 segundos por nível; power-ups desaparecem durante esse tempo.",
    lastBreathLevel: "Nível {level}/13",
    lastBreathDuration: "Duração: {seconds} segundos",
    lastBreathUpgrade: "Melhorar habilidade",
    lastBreathUpgradePrice: "{coins} Neon-moedas · {cards} cartas",
    lastBreathCardProgress: "{available}/{required} cartas",
    lastBreathMaximum: "Nível máximo alcançado.",
    lastBreathUpgradeSuccess: "Meu Último Suspiro evoluiu para o nível {level}.",
    skillCards: "cartas de habilidade",
    skillCardOdds: "{amount} cartas de habilidade",
    lastBreathActive: "MEU ÚLTIMO SUSPIRO",
    shipSkillsTitle: "Habilidades",
    shipSkillCategoryShip: "Habilidades de nave",
    shipSkillCategoryShield: "Habilidades de escudo",
    shipSkillCategoryShot: "Habilidades de tiro",
    shipSkillCategoryHintShip: "Veja as quatro habilidades míticas, que dependem de uma skin específica, e configure Meu Último Suspiro separadamente.",
    shipSkillCategoryHintShield: "Esta categoria é independente. Ainda não há habilidades de escudo disponíveis.",
    shipSkillCategoryHintShot: "Esta categoria é independente. Ainda não há habilidades de tiro disponíveis.",
    shipSkillSpecialHint: "Cada habilidade especial fica vinculada à sua nave.",
    shipSkillDescriptionFlame: "Elimina até 100 inimigos de uma vez. Contra chefes, causa dano equivalente a 75% da vida máxima.",
    shipSkillDescriptionIce: "Congela todos os inimigos por 50 segundos e remove os projéteis inimigos.",
    shipSkillDescriptionVoid: "Depois de derrotar dois chefes, concede invulnerabilidade por 40 segundos.",
    shipSkillDescriptionExplosive: "Elimina até 100 inimigos de uma vez. Contra chefes, causa dano equivalente a 50% da vida máxima.",
    shipSkillSpecialEquip: "Equipar",
    shipSkillSpecialEquipped: "Equipada",
    shipSkillSpecialReady: "Disponível para equipar.",
    shipSkillSpecialLocked: "Obtenha a nave vinculada para desbloquear esta habilidade.",
    shipSkillSpecialHullLocked: "A nave Gelo exige mais de quatro vidas na evolução.",
    shipSkillNoShieldAbilities: "Nenhuma habilidade de escudo foi liberada ainda.",
    shipSkillNoShotAbilities: "Nenhuma habilidade de tiro foi liberada ainda.",
    shipSkillLastBreathTarget: "Skin selecionada para Meu Último Suspiro: {skin}.",
    shipSkillLastBreathNoTarget: "Escolha uma nave na tela Skins usando o botão +.",
    shipSkillLastBreathHint: "Escolha uma nave na tela Skins usando o botão +.",
    shipSkillUnlockHint: "Desbloqueie ao concluir as 11 fases de Por Um Triz.",
    shipSkillSelectShip: "Escolha uma nave épica, lendária ou mítica para configurar.",
    shipSkillEquip: "Equipar",
    shipSkillEquipped: "Habilidade equipada nesta nave",
    shipSkillUnavailable: "Esta habilidade ainda não foi desbloqueada.",
    gameProgressRanking: "RANKING CASUAL",
    gameProgressLoading: "Carregando ranking...",
    gameProgressTarget: "pontos para ultrapassar {name}",
    gameProgressTopOne: "TOP 1",
    gameProgressEventPhase: "Fase {phase}",
    gameProgressEventRemaining: "pontos até a próxima meta",
    gameProgressEventComplete: "EVENTO CONCLUÍDO",
    gameProgressUnavailable: "Ranking indisponível: {message}",
    eventBossDefeated: "Chefe natalino derrotado! +5.000 pontos",
    eventProgressSaved: "Partida encerrada. O progresso do evento foi salvo.",
    eventDetailsTab: "Evento", eventShopTab: "Loja geada",
    frostTokenBalance: "Tokens de cristal de gelo",
    frostTokenCollected: "+{amount} tokens de cristal de gelo",
    frostCoinPack: "Pacote de {amount} Neon-moedas · {price} tokens",
    frostTokenBoost: "Bônus x3 de tokens por 1 dia · {price} tokens",
    frostBoostActive: "Bônus x3 ativo até {date}",
    frostShopBuy: "Comprar", frostShopOwned: "Adquirida", frostShopInsufficient: "Tokens insuficientes",
    frostSkinPurchased: "Skin de geada adicionada à coleção.",
    frostCoinsPurchased: "Pacote de Neon-moedas resgatado.",
    frostBoostPurchased: "Bônus x3 ativado por 24 horas.",
    frostShopInactive: "A loja abre junto com o evento em 1º de dezembro.",
    ornamentEvolution: "Evolução: {stage} · +{bonus}% de dano · {progress}/500 pontos",
    ornamentRed: "Vermelha", ornamentGreen: "Verde", ornamentGold: "Dourada", ornamentSilver: "Prateada",
    badges: "Emblemas", badgesHint: "Colecione emblemas hexagonais e confira como conquistá-los.",
    badgeLocked: "Ainda não conquistado", badgeEarned: "Conquistado em {date}",
    profile: "Perfil", profileHint: "Equipe até três emblemas conquistados. A seleção é conferida e salva na conta online.",
    showResources: "Meus recursos", ownResources: "Recursos da conta",
    friends: "Amizades", friendsHint: "Adicione amigos pelo ID da conta ou pelo nome de jogador.",
    friendSearchType: "Encontrar por", friendById: "ID da conta", friendByUsername: "Nome da conta",
    friendIdentifier: "Nome ou ID", addFriend: "Adicionar amigo", friendRequestSent: "Solicitação de amizade enviada.",
    friendRequests: "Solicitações de amizade", friendRequestsEmpty: "Nenhuma solicitação pendente.",
    friendAccept: "Aceitar", friendDecline: "Recusar", friendRequestPending: "Solicitação enviada",
    friendViewProfile: "Ver perfil", friendRemove: "Remover amigo", friendListEmpty: "Você ainda não tem amigos.",
    friendInboxRequest: "{username} enviou uma solicitação de amizade.",
    friendRequestAccepted: "Amizade aceita.", friendRequestDeclined: "Solicitação recusada.",
    friendRemoved: "Amigo removido.", friendProfileInventory: "Coleção visível para amigos",
    friendOwnedSkins: "Skins: {amount}", friendPassLevel: "Passe do Néon · nível {level}",
    friendPassGold: "Trilha Ouro desbloqueada", friendPassSilver: "Trilha Prata",
    giftBattlePass: "Presentear Passe Neon Ouro", friendGiftOwned: "Passe Ouro já desbloqueado",
    giftPassCost: "Enviar por 600 diamantes?",
    giftPassSuccess: "Passe Neon Ouro enviado para seu amigo.", giftPassAlreadyOwn: "Este amigo já possui o Passe Ouro.",
    friendGiftInsufficient: "Você precisa de 600 diamantes para presentear o Passe.",
    friendOnly: "Esse perfil e a coleção só ficam disponíveis para amigos.",
    profileNoSkins: "Nenhuma skin na coleção.",
    storePackages: "Pacotes", lootBoxes: "Loot Boxes",
    specialBoxKicker: "CAIXA ESPECIAL · 8 A 24 DE DEZEMBRO",
    specialBoxTitle: "Inicial Box Especial!",
    specialBoxDates: "Disponível de 8 a 24 de dezembro de 2026.",
    specialBoxOdds: "Cada skin Mítica tem 3,1% de chance. Prêmios em moedas de 100 a 100.000.",
    spinOne: "Girar x1 · {amount} diamantes", spinTen: "Girar x10 · {amount} diamantes",
    spinNow: "Girar agora", specialBoxConfirm: "Girar x{amount} e receber as recompensas? Esta ação não pode ser desfeita.",
    specialBoxInsufficient: "Você não tem diamantes suficientes para este giro.",
    specialBoxUnavailable: "A Caixa Especial estará disponível de 8 a 24 de dezembro de 2026.",
    specialBoxResults: "Recompensas recebidas: {amount}.", specialBoxDuplicate: "Skin repetida convertida em 100 moedas.",
    abilityFlame: "Chama", abilityIce: "Gelo", abilityVoid: "Círculo Negro", abilityExplosive: "Explosiva",
    abilityUse: "Usar habilidade", abilityReady: "Habilidade pronta · H", abilityCharging: "Carregando habilidade · {seconds}s",
    abilityWaitBoss: "Derrote dois chefes para liberar esta habilidade.",
    abilityNotReady: "A habilidade ainda está carregando.", abilityNeedLives: "Você precisa de mais vidas para usar esta habilidade.",
    iceHullRequirement: "A nave de Gelo exige uma evolução de vida acima de quatro.",
    abilityFrozen: "Inimigos congelados · {seconds}s", abilityFireUsed: "Chama ativada! Os inimigos foram atingidos.",
    abilityIceUsed: "Gelo ativado! Inimigos congelados por 50 segundos.",
    abilityVoidUsed: "Círculo Negro ativado! Você ficará invulnerável por 40 segundos.",
    abilityExplosiveUsed: "Explosão ativada! Os inimigos foram atingidos.",
    profileChecking: "Verificando emblemas salvos na conta...",
    profileLoaded: "Perfil verificado no banco de dados.",
    profileDatabaseRequired: "Este perfil precisa de uma conta conectada para verificar e salvar os emblemas.",
    profileBadgeSaveSuccess: "Emblemas conferidos e salvos na conta.",
    profileBadgeLimit: "Você pode equipar no máximo três emblemas.",
    profileBadgeUnavailable: "Esse emblema ainda não está registrado na conta online.",
    profileBadges: "Emblemas equipados", profileBadgeCollection: "Emblemas conquistados",
    nameColors: "Cores do nome", nameColorsHint: "Preto, branco e cinza são grátis. As demais cores custam 1.000 Neon-moedas.",
    nameColorSelect: "Usar cor", nameColorSelected: "Selecionada",
    nameColorBuy: "Comprar · 1.000 Neon-moedas", nameColorPurchased: "Cor comprada e selecionada.",
    nameColorInsufficient: "Você precisa de 1.000 Neon-moedas para comprar esta cor.",
    nameColorPassUnlock: "Desbloqueada no Passe Ouro, nível 25.",
    nameColorBlack: "Preto", nameColorWhite: "Branco", nameColorGray: "Cinza",
    nameColorPurple: "Roxo", nameColorGreen: "Verde", nameColorYellow: "Amarelo",
    nameColorBlue: "Azul", nameColorGold: "Dourado",
    skinTrialUntil: "Teste até {date}",
    profileNoBadges: "Nenhum emblema conquistado ainda.",
    equipBadge: "Equipar", unequipBadge: "Remover",
    messages: "Mensagens", rewards: "Recompensas", specialPackages: "Pacotes especiais",
    yearEndPack: "Pacote Fim de Ano", yearEndPackKicker: "EDIÇÃO ESPECIAL · 2027",
    yearEndPackDates: "Disponível de 1º de dezembro a 31 de dezembro",
    patchMessageUpcomingTitle: "Atualização de Natal 1.1 a caminho",
    patchMessageUpcomingBody: "Em 1º de dezembro chega a atualização de Natal 1.1, com o Passe do Néon e os eventos natalinos.",
    patchMessageReleasedTitle: "Atualização de Natal 1.1 disponível",
    patchMessageReleasedBody: "A atualização 1.1 chegou com o Login NEON, o Passe do Néon, eventos de Natal e o Pacote Fim de Ano.",
    patchMessage12ReleasedTitle: "Atualização Neon Solar 1.2 disponível",
    patchMessage12ReleasedBody: "A versão 1.2 chegou com o evento Neon Solar, cartas de habilidade e melhorias para Meu Último Suspiro.",
    promoCode: "Código promocional", redeemCode: "Resgatar código",
    promoCodeInvalid: "Código inválido ou inativo.", promoCodeUsed: "Este código já foi resgatado nesta conta.",
    promoCodeSuccess: "Código resgatado! Sua recompensa está na caixa de entrada.",
    debugCodeSuccess: "Modo de depuração ativado. O botão está disponível no topo.",
    rankedCodeSuccess: "Modo ranqueado desbloqueado para esta conta!",
    promoCodePublicNotice: "Códigos promocionais são públicos e não devem ser usados para conceder acesso privilegiado.",
    changeUsername: "Mudar nome", usernameChangeHint: "Seu nome pode ser alterado uma vez a cada 30 dias.",
    usernameChangeNext: "Você poderá mudar seu nome novamente em {date}.",
    usernameChangeSuccess: "Nome alterado. A próxima alteração estará disponível em 30 dias.",
    usernameChangeInvalid: "Use de 3 a 20 letras, números, hífens ou sublinhados.",
    usernameChangeCooldown: "Você só pode mudar o nome uma vez a cada 30 dias.",
    usernameChangeCloudRequired: "Conecte sua conta à nuvem para mudar o nome.",
    edit: "Editar", save: "Salvar", infinite: "∞",
    promoRewardDetails: "{title} · código {code}.",
    luckDropLabel: "CAIXA DA SORTE", luckDropTitle: "Luck Drop",
    luckDropHint: "Receba o Conjunto Luz Azul, Neon-moedas ou cargas de habilidades iniciais.",
    luckDropOdds: "O Conjunto Luz Azul tem 1,4% de chance. Sem skins de eventos, Passe ou loja de diamantes.",
    starsDropBoxKicker: "CAIXA PLANETÁRIA",
    starsDropBoxHint: "Conjuntos planetários Míticos, diamantes, Neon-moedas e cargas de habilidade.",
    starsDropOdds: "Saturno tem 1,1% de chance; cada prêmio de planeta concede o conjunto completo.",
    giantRouletteTitle: "Roleta dos Gigantes",
    giantRouletteDates: "EVENTO PAGO · DISPONÍVEL DE 14 A 26 DE JANEIRO",
    giantRouletteHint: "Gire por 45 diamantes. Cada prêmio Pop-Star entrega nave, escudo e tiro; também há tickets, moldura e Luck Ouro.",
    giantRouletteOdds: "Cada conjunto Pop-Star: 0,3%; tickets: 11%; moldura: 35%; Luck Ouro: 53,1%.",
    giantRouletteTickets: "Tickets Neon: {amount} · válidos somente nesta edição.",
    giantRouletteTicketsLabel: "Tickets Neon",
    giantRouletteSpinOne: "Girar x1 · {cost}",
    giantRouletteSpinTen: "Girar x10 · {cost}",
    giantRouletteTicketCost: "{amount} ticket(s) Neon",
    giantRouletteConfirm: "Confirmar {quantity} giro(s) da Roleta dos Gigantes?",
    giantRouletteSpinning: "A roleta está girando...",
    giantRouletteBefore: "A Roleta dos Gigantes começa em 14 de janeiro de 2027.",
    giantRouletteEnded: "Esta edição da Roleta dos Gigantes terminou.",
    giantRouletteInsufficient: "Saldo insuficiente para este giro.",
    giantRouletteReceivedSet: "Conjunto completo recebido.",
    giantRouletteDuplicateSet: "Conjunto repetido convertido em {amount} diamantes.",
    giantRouletteReceivedFrame: "Moldura Pop-Star recebida.",
    giantRouletteDuplicateFrame: "Moldura repetida convertida em {amount} diamantes.",
    giantRouletteReceivedTickets: "{amount} ticket(s) Neon recebido(s).",
    giantRouletteReceivedCoins: "{amount} Neon-moedas recebidas.",
    giantRouletteGoldLuck: "Luck Ouro",
    starsDropSpinTotal: "Girar {quantity} · {amount} diamantes",
    starsDropDates: "DISPONÍVEL DE 1º A 14 DE JANEIRO",
    starsDropUnavailable: "As Estrelas ficará disponível de 1º a 14 de janeiro.",
    starsDropEnded: "A janela desta edição de As Estrelas terminou.",
    buyLuckDrop: "Girar · {amount}",
    luckDropConfirmTitle: "Girar Luck Drop?", luckDropConfirmHint: "Quer mesmo girar a Luck Drop?",
    starsDropConfirmTitle: "Girar As Estrelas?", starsDropConfirmHint: "Quer mesmo abrir a caixa As Estrelas?",
    starsDropSpinning: "Abrindo As Estrelas...",
    spinQuantity: "Quantidade de giros", spinLuckDropMultiple: "Comprar {quantity} giros · {amount} moedas",
    specialBoxSpinTotal: "Comprar {quantity} caixas · {amount} diamantes",
    luckDropPrice: "Preço", spinLuckDrop: "Girar · {amount}",
    luckDropOpened: "Luck Drop aberta!", luckDropSpinning: "Girando a Luck Drop...",
    luckDropInboxHint: "A recompensa será adicionada à sua conta.",
    luckDropExclusive: "Exclusiva do Luck Drop",
    viewRewards: "Ver recompensas", diamondStore: "Loja de diamantes",
    diamondStoreHint: "Adquira diamantes com seu saldo do Banco Neon. Compras nesta loja não recebem bônus externo.",
    buyDiamonds: "Comprar diamantes", diamondsAmount: "{amount} diamantes", moneyVoidCost: "Custa {amount} no Banco Neon",
    accuracyGame: "Minigame de acerto", minigameLabel: "DESAFIO DE PRECISÃO",
    accuracyHint: "A cada 6 horas, tente acertar o alvo móvel no centro para adicionar 100 ao Banco Neon.",
    startAttempt: "Iniciar tentativa", accuracyReady: "Tentativa disponível agora.",
    accuracyCooldown: "Próxima tentativa em {time}", accuracyActive: "Clique quando o alvo passar pelo centro!",
    accuracyHit: "Acertou! 100 Money-Void foram adicionados ao Banco Neon.",
    accuracyMiss: "Errou! Tente novamente quando o tempo terminar.",
    accuracyMissed: "O tempo acabou. Tente novamente em 6 horas.",
    inboxMessagesEmpty: "Nenhuma mensagem por enquanto.", inboxRewardsEmpty: "Nenhuma recompensa de código promocional.",
    claimReward: "Resgatar", rewardClaimed: "Resgatada", inboxWelcomeTitle: "Boas-vindas ao Neon Void",
    inboxWelcomeBody: "Sua conta está pronta. As recompensas de códigos promocionais aparecem na aba Recompensas.",
    luckDropSkinReward: "Skin recebida: {name} ({rarity}).",
    luckDropCoinsReward: "Recompensa: {amount} Neon-moedas ({rarity}).",
    diamondPurchaseTitle: "Comprar {amount} diamantes?", diamondsPurchased: "Diamantes adicionados à carteira!",
    insufficientMoneyVoid: "Saldo insuficiente no Banco Neon para comprar este pacote.",
    luckDropInsufficientCoins: "Você precisa de 1.000 Neon-moedas para abrir um Luck Drop.",
    coinSkinShop: "Skins básicas", coinSkinShopHint: "Skins simples por Neon-moedas, organizadas por categoria e raridade.",
    coinSkinBuy: "Comprar · {amount} moedas", coinSkinOwned: "Na coleção",
    coinSkinPurchaseFailed: "Não foi possível comprar esta skin.",
    passPresaleKicker: "PRÉ-VENDA · ÚLTIMAS 24 HORAS",
    passPresaleTitle: "Pré-venda do Passe O Sol",
    passPresaleCopy: "Conjunto Tempest azul-neon, Passe Ouro e 15 níveis do Passe O Sol.",
    passPresaleReward: "Inclui o conjunto Tempest completo e 300 diamantes de volta.",
    passPresaleBuy: "Comprar pré-venda · 750 diamantes",
    passPresaleUnavailable: "A pré-venda fica disponível nas últimas 24 horas antes da abertura do Passe.",
    passPresalePurchased: "Pré-venda resgatada: Passe Ouro, 15 níveis e itens concedidos!",
    passPresaleAlreadyPurchased: "A pré-venda do Passe já foi adquirida.",
    passPresaleInsufficient: "Você precisa de 750 diamantes para a pré-venda.",
    shieldTime: "Tempo do escudo",
    rewardBalanceError: "O saldo máximo foi atingido; a recompensa não pôde ser aplicada.",
    restart: "Jogar novamente", mainMenu: "Menu principal", giveUp: "Desistir e voltar ao menu",
    pauseSettings: "Configurações", returnToGame: "Voltar para a partida",
    gameHint: "Mova o mouse ou toque para mover · Tiro automático a cada 500 ms · Esc pausa",
    paused: "Jogo pausado", pausedCopy: "Respire fundo. O espaço ainda estará aqui.", activeMissions: "Missões em andamento",
    allRunMissionsComplete: "Objetivos concluídos nesta partida. Desistir descarta o progresso.",
    gameOver: "Fim de jogo", gameOverCopy: "Pontuação: {score} · Moedas recebidas: {coins}",
    shieldActive: "Escudo ativo", tripleShot: "Tiro triplo", missionComplete: "Missão concluída",
    missionCompleteToast: "Todas as seis missões diárias concluídas! Você ganhou uma Luck Drop.",
    missionCycle: "Ciclo de missões {number}", timerUntil: "Novas missões em",
    timerComplete: "Conclua as seis missões para ganhar uma Luck Drop diária.",
    missionDone: "Concluída", debugPanel: "Painel de depuração",
    debugDescription: "Ferramentas para validar o estado do jogo.", runChecks: "Executar verificações",
    completeMissions: "Concluir missões atuais", resetProgress: "Limpar progresso local",
    testShield: "Testar power-up de escudo", testTriple: "Testar tiro triplo", testPassToken: "Testar ficha do passe",
    testGameOver: "Simular derrota (250 pontos)",
    resetCoins: "Zerar moedas",
    grantTestCoins: "Adicionar 25.000 moedas de teste",
    accountSystem: "SISTEMA NEON VOID", welcomeBack: "Entre na sua conta", login: "Entrar",
    register: "Criar conta", playerName: "Nome de jogador", password: "Senha", emailAddress: "E-mail",
    loginIdentifier: "E-mail da conta na nuvem ou nome local antigo",
    guestContinue: "Continuar como convidado",
    guestAccountHint: "Conta temporária: o progresso será perdido ao sair da conta ou limpar os dados do navegador.",
    guestPlayer: "Convidado",
    guestStarted: "Sessão de convidado iniciada. O progresso não será salvo.",
    guestCloudFeaturesHint: "Esta área exige uma conta conectada. Como convidado, você pode navegar, mas não usar recursos online.",
    accountPersistenceHint: "Contas criadas com e-mail ficam salvas na nuvem: entre com o mesmo e-mail e senha depois de limpar os dados do navegador. Contas antigas locais precisam ser migradas nas Configurações antes disso.",
    cloudMigration: "Migrar conta local", cloudMigrationTitle: "Migrar conta para Firebase",
    cloudMigrationHint: "Vincule esta conta local ao Firebase e sincronize seu progresso. Depois, entre com o e-mail e a senha da nuvem para recuperar a conta em outro navegador.",
    cloudMigrationButton: "Migrar para a nuvem", localPassword: "Senha atual da conta local",
    newCloudPassword: "Nova senha da conta na nuvem", cloudMigrationSuccess: "Conta migrada e sincronizada com Firebase.",
    cloudMigrationAlreadyDone: "Esta conta já está vinculada ao Firebase.",
    cloudApiUnavailable: "Não foi possível conectar ao serviço de contas. Tente novamente.",
    gameDataLoadError: "Não foi possível iniciar o jogo agora. Atualize a página e tente novamente.",
    playerId: "ID do jogador",
    passwordHint: "Use ao menos 10 caracteres. A conta usa Firebase Authentication; guarde seu e-mail e senha.",
    backupImport: "Importar conta JSON", backupImportHint: "Backups locais restauram esta cópia. Se o backup for de uma conta na nuvem, a conta será reconectada e o progresso online mais recente será carregado.",
    backupImportButton: "Importar conta", backupFile: "Arquivo de backup criptografado",
    backupFileRequired: "Selecione um arquivo JSON de backup.",
    backupInvalid: "Backup inválido ou senha incorreta. Confira os dados e tente novamente.",
    backupImported: "Backup importado. Sua conta está pronta neste aparelho.",
    backupCloudRestored: "Conta da nuvem reconectada; o progresso mais recente foi carregado.",
    exportAccount: "Exportar conta JSON", exportHint: "Crie um backup criptografado extra. Contas na nuvem são recuperadas entrando com e-mail e senha.",
    accountCloudHeading: "Conta salva na nuvem",
    accountCloudSaved: "Esta conta está salva na nuvem. Em outro navegador, entre com o e-mail e a senha cadastrados.",
    exportAccountButton: "Exportar backup", backupExportTitle: "Exportar conta criptografada",
    backupExportHint: "Confirme sua senha. Ela será usada para criptografar o arquivo e não será incluída nele.",
    backupExported: "Backup criptografado exportado.",
    evolution: "Evolução", evolutionsHint: "Cada melhoria vai até o nível 10. O primeiro nível custa 100 moedas; os próximos têm preços aleatórios.",
    upgradeDamage: "Dano da nave", upgradeHull: "Vida da nave", upgradeShield: "Vida do escudo",
    level: "Nível", damageValue: "de dano por tiro", hullValue: "vidas", hullValueSingular: "vida",
    shieldValue: "acertos absorvidos", shieldValueSingular: "acerto absorvido",
    upgrade: "Evoluir", maxLevel: "Nível máximo", upgradePurchased: "Melhoria comprada!",
    bossAlert: "CHEFE SE APROXIMANDO: {name}!", bossShielded: "Derrote os protetores para atingir o chefe",
    bossVulnerable: "CHEFE VULNERÁVEL", bossHealth: "VIDA DO CHEFE", bossDefeated: "Chefe derrotado!",
    guardians: "Protetores", testBoss: "Testar chefe",
    faq: "FAQ do jogo", openFaq: "Abrir FAQ",
    faqAcknowledgement: "Li o FAQ e entendi que a conta usa Firebase e que a loja usa somente moedas virtuais, sem pagamentos reais.",
    faqNotice: "O FAQ explica o funcionamento atual do protótipo; não há pagamentos em dinheiro real.",
    faqSettingsHint: "Veja respostas sobre contas Firebase e moedas virtuais.",
    createAccount: "Criar minha conta",
    deleteAccount: "Excluir conta e dados", deleteAccountHint: "Apaga permanentemente sua conta Firebase e os dados salvos neste navegador.",
    deleteAccountConfirmTitle: "Confirmar exclusão da conta?",
    deleteAccountConfirmHint: "Esta ação é permanente. A conta Firebase, o perfil público, saldos, skins, caixa de entrada e dados locais das missões serão apagados e não poderão ser recuperados.",
    confirmDelete: "Excluir permanentemente", deleteAccountSuccess: "Conta e dados excluídos.",
    deleteAccountError: "Não foi possível excluir a conta.",
    localDataDeleteError: "A conta foi excluída, mas não foi possível remover o progresso das missões deste navegador.",
    localStorageUnavailable: "Não foi possível acessar o armazenamento local do navegador.",
    cryptoUnavailable: "Este navegador não oferece criptografia segura. Abra o jogo em HTTPS ou localhost.",
    usernameExists: "Este nome de jogador já está em uso.",
    invalidCredentials: "E-mail, nome antigo ou senha incorretos.",
    faqRequired: "Confirme a leitura do FAQ para criar a conta.",
    offerExpired: "A oferta do Pacote Inicial expirou.",
    logout: "Sair da conta", newAccountOffer: "OFERTA DE NOVA CONTA", viewOffer: "Ver pacote",
    yourBalance: "Seu saldo", packageCost: "Custo do pacote", balanceAfter: "Saldo após comprar",
    purchaseConfirmation: "CONFIRMAR COMPRA", cancel: "Cancelar", buy: "Comprar",
    spendConfirmation: "CONFIRMAR GASTO", spendCost: "Gasto", spendRemaining: "Saldo restante",
    spendDescription: "Confira o custo e o saldo restante antes de confirmar.",
    spendConfirm: "Confirmar gasto", spendInsufficient: "Saldo insuficiente para concluir este gasto.",
    close: "Fechar", noOffers: "Nenhuma oferta disponível para esta conta no momento.",
    offerExpires: "Sua oferta termina em", packagePurchased: "Pacote comprado e guardado no Cofre.",
    packageExpired: "A oferta do Pacote Inicial expirou.", insufficientCoins: "Moedas insuficientes para comprar este pacote.",
    accountCreated: "Conta criada! Guarde seu e-mail e senha.", loggedOut: "Você saiu da sua conta.",
    fullscreenUnavailable: "Não foi possível ativar tela cheia; a partida continuará em janela.",
    gameStartError: "Não foi possível iniciar a partida.",
    gameFinishError: "Não foi possível salvar o resultado da partida no navegador.",
    leaderboard: "Ranking", leaderboardPrivacy: "Privacidade do ranking",
    leaderboardPrivacyHint: "A participação é opcional; o ranking compartilhado mostra nome, emblemas e recorde.",
    joinLeaderboard: "Participar do ranking compartilhado", state: "Estado", noState: "Não informar",
    leaderboardDisclaimer: "Ranking compartilhado entre jogadores. As pontuações vêm do cliente e não têm validação antitrapaça autoritativa.",
    national: "Global", regional: "Estado", leaderboardLoading: "Carregando ranking compartilhado...",
    leaderboardEmpty: "Ainda não há jogadores participantes com pontuação.",
    leaderboardSaved: "Preferências do ranking compartilhado salvas.",
    rankedProfileSaved: "Preferência de visibilidade da Liga NEON salva.",
    playerProfile: "Perfil do jogador", playerProfileScore: "Recorde: {score}",
    playerProfileBadges: "Emblemas equipados", playerProfileNoBadges: "Nenhum emblema equipado.",
    playerNotFound: "Jogador não encontrado.", selectPlayerHint: "Clique para selecionar; clique duas vezes ou use o botão direito para abrir o perfil.",
    event: "EVENTO", eventNotFound: "Este evento não está mais disponível.",
    eventLocked: "Esta skin pertence a um evento e ainda está bloqueada.",
    exitNotice: "Para sair, feche esta aba do navegador.", progressReset: "Progresso das missões reiniciado.",
    abandoned: "Partida abandonada. O progresso desta partida não foi salvo.",
    checkPassed: "OK", checkFailed: "FALHOU",
    clans: "Clãs", clansHint: "Encontre um clã ou crie o seu. Cada clã pode ter até 200 membros.",
    clanDiscover: "Clãs disponíveis", clanCreateTitle: "Crie seu clã", clanCreate: "Criar clã",
    clanCreateDialog: "Criar clã", clanName: "Nome do clã", clanDescription: "Descrição",
    clanCrest: "Brasão inicial", clanAccess: "Acesso", clanPublic: "Público - entrada imediata",
    clanApproval: "Solicitar autorização", clanClosed: "Fechado", clanCreateSubmit: "Fundar por 1.500 moedas",
    clanCreateCostHint: "Fundar um clã custa 1.500 Neon-moedas. Seu cofre começa com 4.000 Néonitas.",
    clanEmpty: "Ainda não há clãs disponíveis.", clanAccessApprovalLabel: "Com autorização",
    clanFull: "Lotado", clanJoin: "Entrar", clanRequestJoin: "Pedir para entrar",
    clanOwn: "Seu clã", clanNoDescription: "Sem descrição.", clanMemberCount: "{count}/200 membros",
    clanGuildCoinLabel: "Néonitas", clanSaveSettings: "Salvar configurações",
    clanNameEditHint: "Alterar o nome custa 50 Néonitas.",
    clanLeave: "Sair do clã", clanMembers: "Membros", clanLeader: "Líder",
    clanOverviewMembers: "Integrantes", clanOverviewTrophies: "Troféus",
    clanOverviewVault: "Cofre do clã", clanOverviewBalance: "Seu saldo",
    clanMember: "Membro", clanRequests: "Solicitações para entrar",
    clanNoRequests: "Nenhuma solicitação pendente.", clanAccept: "Aceitar", clanDecline: "Recusar",
    clanCreateSuccess: "Clã criado!", clanRequestSent: "Solicitação enviada ao líder.",
    clanJoined: "Você entrou no clã!", clanSettingsSaved: "Configurações do clã salvas.",
    clanLeft: "Você saiu do clã.", clanUnavailable: "Os clãs ficam disponíveis na versão 1.2.",
  clanTab: "Clã", clanOverview: "Visão geral", clanManagement: "Gestão",
  clanShop: "Loja do clã", clanBattle: "Batalha",
  clanWeeklyRanking: "Ranking semanal",   clanHireAi: "Contratar 15 jogadores de IA · 3.000 Neon-moedas",
  clanCardQuantity: "Cartas (1–100)",
  clanManagementNegotiation: "Negociações", clanManagementAi: "Clã de IA",
  clanManagementTreasury: "Cofre e distribuição", clanManagementSettings: "Configurações gerais",
  clanBackDiscovery: "Voltar aos clãs",
  clanAiHired: "15 jogadores de IA contratados", clanAiOfferPlaceholder: "Sua oferta em Néonitas",
  clanAiOfferAction: "Negociar com clã de IA", clanDistributeHeading: "Distribuir Néonitas do cofre",
  clanAiAsking: "Pedido: {amount} Néonitas", clanAiCounterAccept: "Aceitar {name} por {amount} Néonitas",
  clanAmountPlaceholder: "Quantidade", clanDistribute: "Distribuir",
  clanShopTitle: "Loja do clã", clanYourBalance: "Seu saldo: {amount} Néonitas",
  clanVaultBalance: "Cofre: {amount} Néonitas", clanBuyCrest: "Brasão {name} · 100 Néonitas",
  clanSkinPackBought: "Pacote de skins comprado", clanBuySkinPack: "Pacote de skins do clã · 1.500 Néonitas",
  clanUpgradeAttack: "Ataque", clanUpgradeDefense: "Defesa", clanUpgradeHealth: "Vida",
  clanUpgradeFireRate: "Velocidade de tiro", clanUpgradeCard: "Comprar cartas · 25 Néonitas cada",
  clanUpgradeLevel: "nível {level}/25 · {cards} cartas",
  clanUpgradeNext: "Evoluir · {count} carta(s)", clanUpgradeMax: "Nível máximo",
  clanBattleTitle: "Batalha diária · 18h–18h05 (Brasília)",
  clanBattleHint: "A nave e o losango combatem automaticamente. Prepare os níveis antes das 18h.",
  clanBattleSchedule: "A nave e o losango combatem automaticamente. {start}–{end} (Brasília). Prepare os níveis antes das 18h.",
  clanLevelOption: "Nível {level}", clanShipLabel: "Nave", clanEnemyLabel: "Inimigo",
  clanAiLabel: "IA", clanRankingEntry: "{name}{ai} — {trophies} troféus{eligibility}",
  clanRankingReward: "{place}º lugar: {amount} Néonitas",
  clanRankingPlace: "{place}º lugar",
  clanBattleRefresh: "Atualizar batalha", clanPrepareDefense: "Preparar defesa",
  clanBattleDone: "Batalha concluída", clanBattleActive: "Defendendo a base",
  clanBattlePreparing: "Base em preparação", clanShipHealth: "Vida da nave do clã",
  clanEnemyHealth: "Vida do inimigo", clanBattleVictory: "Defesa concluída",
  clanBattleDamage: "A base sofreu dano", clanEnemyLosango: "Inimigo losango",
  clanClaimDrop: "Resgatar Luck Drop", clanDropClaimed: "Luck Drop já resgatada",
  clanBuySuccess: "Compra concluída na Loja do Clã.",
  clanPreparationSaved: "Defesa preparada para a batalha.",
  clanClaimSuccess: "Luck Drop: {amount} Néonitas adicionadas à sua carteira.",
  clanDistributionSuccess: "Néonitas distribuídas. Esta transferência não pode ser desfeita.",
  clanAiAcquired: "Clã de IA adquirido.", clanAiOfferAccepted: "Oferta aceita: {name} agora faz parte do clã.",
  clanAiOfferDeclined: "{name} recusou a oferta.",
  clanAiCounterOffer: "Contraproposta recebida: {amount} Néonitas. Válida por 7 dias.",
  clanAiChat: "Conversa com a liderança de IA", clanAiChatPlaceholder: "Pergunte pelo preço ou pelos membros...",
  clanAiSend: "Enviar mensagem",
  clanRealNegotiation: "Negociação entre clãs reais", clanOfferAmount: "Sua proposta em Néonitas",
  clanSendOffer: "Enviar proposta", clanOfferStatusOpen: "Pendente", clanOfferStatusCounter: "Contraproposta",
  clanOfferAccept: "Aceitar", clanOfferDecline: "Recusar", clanOfferCounter: "Contraproposta",
  clanOfferMessage: "Mensagem", clanOfferSendMessage: "Enviar",
  clanRankingNeedMembers: "precisa de 15 membros ou IA",
  },
  en: {
    devModeVersionLabel: "DEV · VERSION 1.2",
    battlePassCollectionSetting: "Passes on profile",
    battlePassCollectionSettingHint: "Show your pass history on your profile. Purchased passes appear in gold and others in silver.",
    battlePassCollectionVisibility: "Show passes on my profile",
    battlePassCollectionSaved: "Pass display preference saved.",
    profilePasses: "Battle passes",
    profilePassOwned: "Gold Pass purchased",
    profilePassUnowned: "Gold Pass not purchased",
    solarPassTokens: "Solar Tokens",
    passRewardProfileFrame: "Banner: {name}",
    passPresaleTempestCopy: "Neon-blue Tempest set, Gold Pass, and 15 levels of The Sun Pass.",
    passPresaleTempestReward: "Includes the complete Tempest set and 300 diamonds back.",
    passPresaleTempestBuy: "Buy Tempest presale",
    releaseNotesKicker1176: "UPDATE 1.1.7.6",
    releaseNotesKicker12: "UPDATE 1.2",
    releaseNotesEvent12: "Neon Solar event: 20 rewards over 25 days; missed days do not break progress.",
    releaseNotesSkills12: "Universal cards upgrade Meu Último Suspiro to level 13 and extend its duration.",
    releaseNotesDrops12: "Luck Drops and loot boxes can award skill cards, 1–100 per reward.",
    releaseNotesBalance1176: "Neon Balance 01: bosses, kamikazes and homing projectiles now scale with evolution levels.",
    releaseNotesCombat1175: "Enemies can reach 500 px/s; a card tracks progress toward casual leaderboard ranks and event phases.",
    releaseNotesFrames1175: "Sun & Earth and Andromeda textures updated; their banners remain reserved for version 1.2.",
    debug: "Debug", menuOpen: "Open menu", menuClose: "Close menu",
    tagline: "A SHOOTER FROM ANOTHER GALAXY", subtitle: "The void is calling. Will you answer?",
    play: "Play", trainingMode: "Training", trainingHint: "Practice with your ship and skins. You cannot lose lives or progress.", trainingShield: "Test shield", trainingTripleShot: "Test triple shot", trainingExit: "Exit training", trainingHits: "Targets hit: {count}", credits: "Credits", creditsKicker: "GAME TEAM", creditsIdeas: "Ideas director", creditsProgrammers: "Lead programmers", creditsArt: "Graphic design", creditsDirector: "Game director",
    devModeTitle: "Development version", devModeHint: "Switch to the DEV interface to test version 1.2. Test progress will not be saved to your account.", devModeEnable: "Enable DEV version", devModeDisable: "Return to standard version", devModeBanner: "DEVELOPMENT VERSION · PROGRESS IS NOT SAVED", devModeExit: "Exit DEV", devModeDenied: "DEV mode requires an active admin session, automatically granted to ADM accounts.", devModeEnabledToast: "DEV version 1.2 enabled. Test progress will not be saved.", devModeDisabledToast: "Standard version restored.", devBugReportLabel: "Report a bug", devBugReportPlaceholder: "Describe what happened and how to reproduce it.", devBugReportExport: "Export report", devBugReportSaved: "Bug report exported.",
    rankedModeEnter: "NEON League mode", rankedModeReturn: "Standard mode", rankedSeason: "SEASON 2", rankedTitle: "NEON League", rankedShieldHint: "Select the shield to see league rewards", rankedRewards: "League rewards", rankedRewardsHint: "Reach a division to unlock its season rewards.", rankedRewardsEarned: "{count} new NEON League reward(s) unlocked!", rankedGlobalUnlock: "The Global Top unlocks at 3,400 trophies.", rankedTrophies: "Trophies", rankedPlay: "Play ranked", rankedNational: "National Top", rankedGlobal: "Global Top", rankedProfilePrivacy: "Show NEON League on profile", rankedProfilePrivacyHint: "Your rank, trophies, and season history stay hidden from others until you allow them to be shown.", rankedProfileVisibility: "Show rank, trophies, and history on my profile", rankedHistoryTitle: "Season history", rankedHistorySeason: "Season {number}", rankedHistoryEmpty: "No completed seasons yet.", rankedHistoryEntry: "{season} · National: #{national} · Global: #{global} · {trophies} trophies", rankedWeeklyTitle: "Weekly ranked missions", rankedWeeklyHint: "Finish matches and score goals to earn coins. Missions reset with the ranked week.", rankedMissionPlayOne: "Play 1 ranked match", rankedMissionPlayFive: "Play 5 ranked matches", rankedMissionScore3500: "Score 3,500 points in ranked matches", rankedMissionScore15000: "Score 15,000 points in ranked matches", rankedMissionProgressMatches: "{current} / {goal} matches", rankedMissionProgressScore: "{current} / {goal} points", rankedMissionCompleted: "Completed", rankedMissionReward: "+{amount} coins", rankedMissionsRewarded: "{count} ranked mission(s) completed: +{amount} coins.", rankedRewardSkin: "Skin", rankedRewardBadge: "Badge", rankedRewardCharge: "Ability charge", rankedRewardDivision: "Division {name}", runSummaryTitle: "Match summary", runSummaryScore: "Score", runSummaryRecord: "Personal best", runSummaryCoins: "Neon Coins earned", runSummaryPassTokens: "Pass tokens earned", runSummaryPassLevel: "Pass level", runSummaryTrophies: "Trophies earned", runSummaryTrophyTotal: "Total trophies", runSummaryEvent: "Event progress", runSummaryEventPoints: "Points this match", runSummaryEventTotal: "Total progress", runSummaryEventMilestones: "Score milestones completed this match", runSummaryEventMilestonesValue: "{completed} of {total}", profileFrames: "Profile frames", profileFramesHint: "Choose an unlocked frame for your profile.",
    settings: "Settings", skins: "Skins", store: "Store", missions: "Missions", evolution: "Upgrades", battlePass: "Neon Pass", exit: "Exit",
    battlePassHint: "Collect tokens that fall during matches to advance to level 40.",
    passSeasonEndsIn: "Time until the season ends: {time}",
    passSeasonCountdownFormat: "{days}d {hours}h {minutes}m {seconds}s",
    passSeasonEnded: "This season has ended.",
    rankedSeasonStartsIn: "Season starts in: {time}",
    rankedSeasonEndsIn: "Season ends in: {time}",
    rankedSeasonCountdownFormat: "{days}d {hours}h {minutes}m {seconds}s",
    battlePassUnavailable: "The Neon Pass will be available on December 1.",
    passDropAcquired: "You earned a Pass Luck Drop. It has been saved to your Vault.",
    battlePassLevel: "Pass level", battlePassTokens: "Tokens", battlePassPremium: "Neon Pass Gold",
    battlePassBuy: "Unlock Gold", battlePassOpenDrop: "Open Pass Luck Drop",
    battlePassMaxLevel: "Maximum level reached. All rewards are unlocked.",
    battlePassExtrasTitle: "EXTRAS",
    battlePassExtrasHint: "At level 40, earn a random reward for every 15 tokens.",
    battlePassExtrasProgress: "{current} / {required} tokens",
    battlePassExtraCoins: "Pass extra: +{amount} Neon Coins.",
    battlePassExtraCharges: "Pass extra: +{amount} charge(s) for {ability}.",
    battlePassExtraCards: "Pass extra: +{amount} skill cards.",
    battlePassVoucherActivate: "Activate Pass voucher · {count}",
    battlePassVoucherStored: "Pass voucher saved for a future season.",
    passUnlockedTitle: "Unlocked!",
    passUnlockedCopy: "The Gold track is ready.",
    battlePassPremiumActive: "Gold track unlocked",
    battlePassPurchaseTitle: "Unlock the Gold track for 450 diamonds?",
    battlePassPurchased: "Gold Pass unlocked! Available rewards have been granted.",
    battlePassInsufficientDiamonds: "You need 450 diamonds to unlock the Gold track.",
    battlePassDropResultSkin: "Pass Luck Drop: {name} ({rarity}).",
    battlePassDropResultCoins: "Pass Luck Drop: +{amount} Neon Coins.",
    battlePassDropEmpty: "You already own the available skins. Reward: 500 Neon Coins.",
    battlePassLevelUp: "Neon Pass level {level} unlocked!",
    battlePassLevelUpWithDrop: "Level {level} unlocked! The Luck Drop has been saved to your Vault.",
    passTrackFree: "SILVER · FREE", passTrackGold: "GOLD · PREMIUM",
    passLevelLabel: "Level {level}",
    passRewardDrop: "Exclusive Luck Drop", passRewardCharge: "1 ability charge",
    passRewardCoins: "{amount} Neon Coins", passRewardEmpty: "No reward",
    passRewardSkin: "Skin: {name}", passRewardLocked: "Reward locked",
    passRewardStartingCharge: "{amount} starting charge(s) · {ability}",
    passRewardSkinTrial: "14-day trial: {name}", passRewardNameColor: "Name color: {name}",
    passRewardUnlocked: "Unlocked", passRewardReceived: "Received",
    passNextLevel: "Next level: {level}", passProgress: "{current} / {required} tokens",
    passPremiumLocked: "Unlock Gold to receive this reward.",
    startingSkills: "Starting ability", startingSkillsHint: "Each ability has its own charges. The selected charge is consumed when you start.",
    startWithoutSkill: "Play without an ability",
    startingSkillShop: "Starting ability charges", startingSkillShopHint: "Buy charges to choose an ability before a match.",
    buyOneCharge: "Buy x1", buyTenCharges: "Buy x10", chargePrice: "{amount} coins",
    chargesPurchased: "Added {amount} charges for {ability}.",
    missionDrops: "Mission Luck Drops", openMissionDrop: "Open Luck Drop",
    dailyChallengeKicker: "DAILY CHALLENGE", dailyScoreTitle: "90K Score Run",
    dailyScoreHint: "Accumulate 90,000 points across runs today to earn 4,500 Neon Coins.",
    dailyScoreReward: "Reward: 4,500 coins", dailyScoreReset: "Progress resets at midnight in the Brasília time zone.",
    dailyScoreComplete: "Daily challenge complete! +4,500 Neon Coins.",
    missionDropCoinsReward: "Mission Luck Drop: {amount} Neon Coins.",
    missionDropChargesReward: "Mission Luck Drop: {amount} charges of {ability}.",
    missionDropNoCredits: "Complete all six daily missions to earn a Luck Drop.",
    vault: "Vault", openVault: "Open Vault", vaultHint: "Save Luck Drops and packs to open whenever you want.",
    vaultItems: "Stored items", vaultEmpty: "No boxes or packs stored.", vaultOpen: "Open selected",
    vaultOpenNow: "Open now", vaultLater: "Save for later",
    vaultAcquireTitle: "Item received", vaultAcquireCopy: "You received {item}. Open it now or save it in the Vault?",
    vaultResultsTitle: "Rewards received", vaultWeeklyDrop: "Weekly Luck {week}",
    vaultLuckDrop: "Luck Drop", vaultMissionDrop: "Mission Luck Drop",
    vaultLuckDayDrop: "Luck Day",
    vaultPassDrop: "Pass Luck Drop", vaultSpecialBox: "Special Box",
    vaultWelcomePack: "Starter Pack", vaultUnknownRarity: "Rarity determined when opened",
    vaultPackContents: "Pack contents", vaultDrawOdds: "Possible rewards", vaultSkinPreview: "Skin: {name}",
    vaultCoinsPreview: "+{amount} Neon Coins", vaultDiamondsPreview: "+{amount} diamonds",
    vaultOddsPreview: "{odds}% chance",
    vaultChargesPreview: "{amount} ability charge(s)",
    vaultItemCount: "X{amount}", vaultSpecialBoxUnavailable: "The Special Box is not available right now.",
    dropInfo: "Odds", dropInfoTitle: "Contents and odds", skinPreview: "SKIN PREVIEW",
    starsDropTitle: "The Stars", specialBoxTitle: "Special Box",
    missionDropSection: "Mission Luck Drop", paidDropSection: "Store Luck Drop",
    dropOddsSummary: "{reward} · {odds}% chance",
    dropChargeOdds: "{amount} ability charge(s), randomly selected from the three abilities",
    dropPaidSkinOdds: "{rarity}: {odds}%",
    goldShieldRotation: "Golden Star Shield rotation",
    rotateShield: "Rotate the shield during a match",
    soundEffects: "Sound effects", soundEffectsHint: "Enable sounds for menus, the reward wheel, and matches.",
    music: "Music", musicHint: "Choose from available tracks in the Jukebox; 15-second previews start halfway through each track.",
    musicVolume: "Volume", muteMusic: "Mute music", unmuteMusic: "Turn on music",
    musicTrack: "Track",
    musicTrackAll: "Cycle through available tracks",
    musicTrackNatal1: "Neon Christmas",
    musicTrackNatal2: "Christmas Neon",
    musicTrackNatal3: "Neon Race",
    musicTrackLoop: "Looping",
    openJukebox: "Jukebox",
    jukeboxTitle: "Jukebox",
    jukeboxHint: "Listen to a 15-second preview before selecting a track.",
    jukeboxPreview: "Play preview · 15 sec",
    jukeboxSelect: "Select track",
    jukeboxSelected: "Selected track",
    jukeboxPreviewCode: "Update preview for ADM",
    jukeboxPreviewCodeHint: "Enter NEONCLA to test tracks from update 1.2.",
    jukeboxPreviewCodeActivate: "Enable preview",
    jukeboxPreviewCodeDenied: "The test code is available only to ADM accounts.",
    scoreAnimation: "Score animation",
    scoreAnimationSmooth: "Smooth",
    scoreAnimationOff: "Off",
    musicUnsupported: "This browser does not support music playback.",
    musicPlaybackError: "Could not play the music:",
    peopleCompetition: "Players", aiCompetition: "AI",
    player: "Player", anonymousPlayer: "Player",
    weeklyPrizesGranted: "Last week's competition prizes were delivered.",
    weeklyPrizeError: "Could not calculate weekly prizes:",
    medals: "Medals", medalGold: "Gold Medal", medalSilver: "Silver Medal",
    medalBronze: "Bronze Medal", medalForWeek: "Weekly leaderboard",
    medalModalityPlayers: "Players", medalModalityAi: "AI", medalModalityBoth: "Players and AI",
    medalEarnedOn: "Earned on {date} · {year}", medalEmpty: "No medals earned yet.",
    weeklyRewardsHint: "Weekly prizes: 1st gets 15 Luck Drops and 10,000 coins; 2nd, 5 drops and 5,000; 3rd, 3 drops and 2,000; 4th and 5th, 1,500 coins.",
    weeklyPeakHint: "Five rivals progress throughout the week; the strongest can reach up to five times their reference score.",
    weeklyCompetitionStarts: "Week {week} starts in {time}.",
    weeklyCompetitionEnds: "Week {week} ends in {time}. The next race starts Sunday at 10 AM.",
    startingSkillChargeStatus: "Available charges: {amount}",
    startingSkillConfirm: "Continue", startingSkillConfirmTitle: "Confirm ability?",
    startingSkillStart: "Confirm and play", startingSkillCancel: "Back",
    startingSkillConfirmation: "Use {ability} in this match? One charge will be consumed.",
    startingSkillNoCharges: "You have no ability charges. Progress in Neon Pass to earn more.",
    abilityTripleShot: "Triple shot", abilityTripleShotHint: "Fires three shots for 30 seconds.",
    abilityShield: "Infinite shield", abilityShieldHint: "Blocks all damage for 45 seconds.",
    abilityExtraLives: "+2 lives", abilityExtraLivesHint: "Grants two extra lives, which expire after 120 seconds.",
    abilityX100: "x100 Charge", abilityX100Hint: "Each enemy defeated grants 300 points for 60 seconds.",
    comboLabel: "COMBO", comboTimer: "COMBO x{count} · {seconds}s",
    arenaEventAsteroids: "EVENT: ASTEROID SHOWER",
    arenaEventEnergy: "EVENT: ENERGIZED AREA",
    arenaEventMinefield: "EVENT: MINEFIELD",
    arenaEventLaserSweep: "EVENT: LASER SWEEP",
    arenaEventGravityWell: "EVENT: GRAVITY WELL",
    arenaEventSupplyDrop: "EVENT: SUPPLY DROP",
    arenaEventEnemyRush: "EVENT: ENEMY RUSH",
    arenaEventComboSurge: "EVENT: COMBO SURGE",
    arenaEventPlasmaRain: "EVENT: PLASMA RAIN",
    modifierOfferTitle: "CHOOSE A MODIFIER",
    modifierOfferCopy: "The match is paused. Choose a bonus for this run.",
    modifierOfferTimer: "Choose in {seconds}s",
    modifierOfferAuto: "Time's up: a modifier was selected automatically.",
    modifierRapidFire: "Rapid fire", modifierRapidFireHint: "Increases firing rate by 18%.",
    modifierHeavyHitter: "Heavy hitter", modifierHeavyHitterHint: "Increases shot damage by 15%.",
    modifierExtraLife: "Extra life", modifierExtraLifeHint: "Grants one additional life this match.",
    modifierShieldBattery: "Shield battery", modifierShieldBatteryHint: "Restores up to 15 shield HP, capped at 90.",
    modifierLongCombo: "Long combo", modifierLongComboHint: "Adds 2 seconds to the combo window.",
    modifierScoreBoost: "Score boost", modifierScoreBoostHint: "Grants 20% more points per enemy defeated.",
    modifierMagnet: "Pickup magnet", modifierMagnetHint: "Increases pickup collection range.",
    modifierShieldFinder: "Shield finder", modifierShieldFinderHint: "Increases the chance for enemies to drop shields.",
    modifierSlowEnemies: "Slow enemies", modifierSlowEnemiesHint: "Reduces enemy speed by 15%.",
    modifierKamikazeGuard: "Kamikaze guard", modifierKamikazeGuardHint: "Reduces kamikaze blast damage.",
    modifierBossBreaker: "Boss breaker", modifierBossBreakerHint: "Deals more damage to bosses, after their resistance.",
    modifierQuickCharge: "Quick charge", modifierQuickChargeHint: "Reduces special ability cooldown.",
    modifierTripleBurst: "Triple burst", modifierTripleBurstHint: "Adds 20s of triple shots, up to the 99s cap.",
    modifierBossRepair: "Boss repair", modifierBossRepairHint: "Restores one life when a boss is defeated.",
    modifierExtraLoot: "Extra loot", modifierExtraLootHint: "Increases the chance to receive power-ups.",
    modifierLostTreasure: "Lost Treasure", modifierLostTreasureHint: "Doubles the coins earned when the match ends.",
    powerupRegeneration: "Regeneration", powerupTemporalDistortion: "Temporal distortion",
    powerupTitanic: "Titanic Ship",
    powerupHealingCollected: "Regeneration: +{amount} life/lives",
    powerupTemporalCollected: "Enemies slowed for up to 7s",
    powerupTitanicCollected: "Damage taken reduced by 50% for up to 25s",
    powerupStatusTimer: "{name} · {seconds}s",
    bossNameDemolition: "Orange Demolisher",
    reviveTitle: "You lost!",
    reviveCopy: "Do you want to return to the match?",
    revivePay: "Revive for {amount} diamond(s)",
    reviveCancel: "Cancel and view results",
    reviveCountdown: "Time to decide: {seconds}s",
    reviveInsufficientDiamonds: "Not enough diamonds to return to the match.",
    reviveInvulnerability: "INVULNERABLE · {seconds}s",
    abilityTimer: "{ability} · {seconds}s",
    treeEvolution: "Christmas Tree Evolution", treeEvolutionHint: "Preview all three stages and evolve with diamonds.",
    treeLevel: "Stage {level}", treeEvolutionBuy: "Evolve · {amount} diamonds",
    solarEvolution: "Sun stages", solarEvolutionHint: "Unlock new stages with diamonds and choose from the ones you own.",
    solarEvolutionBuy: "Unlock · {amount} diamonds",
    solarEvolutionSuccess: "Sun evolved to stage {level}!",
    solarEvolutionUnlocked: "Stages unlocked",
    solarShieldEvolution: "Solar Crown stages",
    solarShieldEvolutionHint: "The Solar Crown can only use stages unlocked by the ship.",
    solarStageCommon: "Common Sun", solarStageWhite: "Superwhite Sun", solarStageRedGiant: "Red Giant",
    treeEvolutionCurrent: "Current stage", treeEvolutionComplete: "The tree is already at its maximum stage.",
    treeEvolutionSuccess: "Christmas Tree evolved to stage {level}!",
    lightsModeTitle: "Christmas Lights Animation",
    lightsModeOff: "Off", lightsModeFast: "Blinking fast",
    lightsModeSlow: "Blinking slowly", lightsModeSteady: "Always on",
    lightsPreview: "Preview selected animation",
    insufficientDiamonds: "Not enough diamonds for this evolution.",
    homeHint: "Move the mouse or touch to move · Auto-fire", menuLabel: "MENU",
    tutorialReplay: "View tutorial", tutorialKicker: "GETTING STARTED", tutorialTitle: "How to play",
    tutorialProgress: "Tutorial progress", tutorialStepCount: "Step {current} of {total}",
    tutorialMovementTitle: "Move your ship", tutorialMovementCopy: "Move the mouse or drag your finger over the play area to steer your ship.",
    tutorialShootingTitle: "Shooting is automatic", tutorialShootingCopy: "Your ship fires every half-second. Position yourself to hit enemies and earn points.",
    tutorialPowerupsTitle: "Collect power-ups", tutorialPowerupsCopy: "Some enemies drop power-ups. Touch them to activate effects such as a shield or triple shot.",
    tutorialHudTitle: "Follow the match", tutorialHudCopy: "Your score and lives appear in the HUD. When a temporary effect is active, its remaining time appears there too.",
    tutorialPauseTitle: "Pause when needed", tutorialPauseCopy: "Use the Pause button to open match options. If your ship has a special ability, use the H button or press H on a computer.",
    tutorialPrevious: "Previous", tutorialNext: "Next", tutorialSkip: "Skip tutorial",
    tutorialContinue: "Continue", tutorialDone: "Finish",
    neonAccounts: "NEON ACCOUNTS", addAccount: "Add account", switchAccount: "Use this account",
    accountsHint: "Keep multiple accounts in this browser and switch profiles without signing out.",
    currentAccount: "Current account", switchAccountSuccess: "Account changed. Restarting on the home screen.",
    addAccountHint: "Your current authentication will be hidden temporarily. Sign in or create another account.",
    switchAccountCloudUnavailable: "This account session is not available yet. Sign in to it again.",
    treeSelectLevel: "Use stage {level}",
    graphics: "Graphics", graphicsHint: "Controls the amount of particles and animated effects.",
    minimum: "Low", medium: "Medium", high: "High", language: "Language",
    languageHint: "Choose the interface language.", back: "Back", skinsHint: "Choose ship, shield, and shot visuals.",
    canvasSize: "Canvas size", canvasSizeHint: "Use a window or request fullscreen on PC.",
    windowed: "Windowed", fullscreen: "Fullscreen (PC)",
    ship: "Ship", shield: "Shield", shot: "Shot", rarity: "Rarity", equip: "Equip", equipped: "Equipped",
    skinSortAscending: "Sort: rarity ascending", skinSortDescending: "Sort: rarity descending",
    skinFavoriteAdd: "Add skin to favorites", skinFavoriteRemove: "Remove from favorites",
    skinFavoritesLimit: "You can favorite up to 12 skins per category.",
    missionPopups: "Mission notifications", missionPopupsHint: "Show a message when a mission is completed.", enabled: "Enabled",
    coins: "Neon Coins", diamonds: "Diamonds", moneyVoid: "Money-Void", walletBalance: "WALLET", score: "Score", lives: "Lives", pause: "Pause", resume: "Resume",
    inbox: "Inbox", events: "Events", eventsHint: "Browse active and upcoming events.",
    gameSites: "Game sites", gameSitesKicker: "NEON VOID · INFORMATION",
    gameSitesHint: "View official subsites with statistics and updates.",
    neonStoreSiteTitle: "Neon Store",
    neonStoreSiteHint: "Buy diamonds and the Pass with virtual balance; rewards arrive in your inbox.",
    neonBankSiteTitle: "Neon Bank",
    neonBankSiteHint: "Check your virtual balance and work to earn Money-Void.",
    balanceNeon01Title: "Neon Balance 01",
    balanceNeon01Hint: "Boss health, kamikaze damage and homing projectiles by evolution level.",
    openSite: "Open site",
    releaseNotes: "What's New", releaseNotesKicker: "UPDATE 1.1.7.6",
    releaseNotesTitle: "Update highlights", releaseNotesAdded: "New content",
    releaseNotesFixed: "Fixes and improvements",
    releaseNotesLoginEvent: "NEON Login event with 15 rewards and the New Era badge.",
    releaseNotesTutorial: "A guided tutorial introduces match controls and systems.",
    releaseNotesPass: "Neon Pass, December events, and the presale offer.",
    releaseNotesShop: "Basic Neon Coin skins and bulk loot-box purchases.",
    releaseNotesMobile: "Collapsible mobile menu and match HUD with lives and shield timer.",
    releaseNotesVault: "Save reward boxes in the Vault and open them later.",
    releaseNotesMusic1173: "A third Christmas track is now available for matches.",
    releaseNotesMenuSounds1173: "New entry sounds play when opening Ranking and the Vault.",
    releaseNotesBosses: "Four new bosses rotate with the hexagonal boss in casual, ranked, and event matches.",
    releaseNotesKamikaze: "Kamikaze orbs warn before exploding; dodge their blast radius to protect your lives.",
    releaseNotesLifeBar: "The bar under your ship shows shield charge and turns gray during initial protection.",
    releaseNotesMobileHud: "On mobile, match HUD balances are hidden and power-up timers are visible.",
    releaseNotesDiamondToken: "In casual and ranked matches, a token may drop every five seconds; collect it to earn 10 diamonds.",
    releaseNotesSkins: "Favorite up to 12 skins per category, sort by rarity, and keep Neon Void out of the unlockable list.",
    diamondTokenMessageTitle: "New diamond token",
    diamondTokenMessageBody: "In casual and ranked matches, there is a 1-in-10 chance for a token to drop every 5 seconds. Collect it to receive 10 diamonds.",
    diamondTokenCollected: "Token collected: +{amount} diamonds!",
    diamondWalletFull: "Your diamond wallet is at its limit.",
    bossNameHexagon: "Crimson Hex", bossNameSolar: "Solar Core",
    bossNamePrism: "Frost Prism", bossNameVoid: "Void Bastion", bossNameHoliday: "Holiday Boss",
    bossNameYeti: "YETI",
    loginEventTitle: "Neon Solar", loginEventKicker: "LOGIN EVENT",
    loginEventHint: "Log in on different days to claim 20 rewards between January 1 and 25. Missed days do not break your progress.",
    loginEventStartsIn: "The event starts in {time}.",
    loginEventEndsIn: "The event ends in {time}.",
    loginEventAvailableToday: "Today's reward is ready to claim!",
    loginEventNextClaim: "Your next claim is available in {time}.",
    loginEventCompleted: "You claimed all rewards in this event!",
    loginEventClosed: "The NEON Login event has ended.",
    loginEventProgress: "Rewards claimed: {claimed} / {total}",
    loginEventDay: "Day {day}", loginEventClaim: "Claim",
    loginEventClaimed: "Claimed",
    loginEventLocked: "Claim the previous reward first",
    loginEventClaimToday: "Come back tomorrow to claim your next reward.",
    loginEventClaimedToast: "NEON Login reward claimed!",
    loginEventRewardError: "This reward cannot be claimed right now.",
    loginEventRewardCoins: "{amount} Neon Coins",
    loginEventRewardDiamonds: "{amount} diamonds",
    loginEventRewardLuckDay: "Luck Day · saved in the Vault",
    loginEventRewardBadge: "{name} badge",
    loginEventRewardSkillCards: "{amount} skill cards",
    loginEventBadgeUnknown: "New Era",
    luckDayDropResult: "Luck Day: +{amount} diamonds.",
    adminMode: "Admin panel", adminPanel: "Admin panel", adminRequestSite: "Request admin access",
    admMode: "ADM account", admAccount: "ADM account",
    admDevHint: "ADM accounts automatically have access to the Admin panel and DEV version.",
    admOpenAdminPanel: "Open Admin panel",
    admDescription: "Your account has an infinite balance and can gift friends.",
    admInfiniteWallet: "Neon Coins and diamonds: unlimited",
    admUnlockCollection: "Unlock full collection",
    admUnlockCollectionHint: "Unlocks skins, banners/profile frames, badges, and name colors without changing levels, matches, coins, or diamonds.",
    admUnlockCollectionSuccess: "Full collection unlocked.",
    admUnlockCollectionRequiresAdm: "This feature is only available in ADM mode.",
    admUnlockCollectionUnavailable: "The game catalogs have not loaded yet.",
    admSeasonSkinPreview: "ADM preview · does not unlock this skin",
    admGiftFree: "Free",
    admPassGiftLimit: "Passes gifted: {sent} / 10",
    admResourceGiftLimits: "Gift limit: 10,000 Neon Coins or 1,000 diamonds.",
    admActivationSuccess: "ADM code accepted. The ADM account, Admin panel, and DEV version are now available.",
    admAlreadyActive: "This account already has admin mode.",
    admRequiresCloud: "Sign in to a cloud-connected account to activate admin mode.",
    admActivationUnavailable: "Admin activation is unavailable. Try again later.",
    adminRequestHint: "Send an application for the master account to review.",
    secretBadge: "Secret badge", secretBadgeDescription: "Earn this secret badge to reveal its details.",
    giftCurrency: "Gift coins/diamonds",
    friendGiftHubTitle: "Gift center",
    friendGiftHubHint: "Choose a gift to send directly to this friend.",
    giftRecipient: "Gift for {username}",
    giftCurrencyDescription: "Choose Neon Coins or diamonds and set the amount.",
    giftPassDescription: "Unlock the Neon Pass Gold track for this player.",
    giftCurrencySuccess: "Gift sent to your friend's reward inbox.",
    friendGiftReceived: "Gift sent by {username}.",
    diamondSkins: "Exclusive skins", diamondSkinBuy: "Buy for {amount} diamonds",
    diamondSkinOwned: "Owned", diamondSkinInsufficient: "You don't have enough diamonds for this skin.",
    diamondSkinPurchased: "Skin purchased and added to your collection.",
    diamondCoinExchange: "Buy coins with diamonds",
    diamondCoinsAmount: "{amount} Neon Coins",
    diamondCoinsBuy: "Exchange for {amount} diamonds",
    decemberOffersTitle: "December offers",
    decemberOffersDates: "CHRISTMAS OFFERS · DECEMBER 10–25",
    decemberSeasonTitle: "Season Pack",
    decemberSeasonDescription: "15,000 Neon Coins, up to 5 levels on the current Pass (adjusted to the remaining space), and the Betelgeuse ship.",
    decemberGoldTitle: "Gold Pack",
    decemberGoldDescription: "Receive 50,000 Neon Coins.",
    decemberGiftTitle: "Christmas Gift",
    decemberGiftDescription: "5,000 Neon Coins, a leaf-wreath shield, and Christmas leaf shots.",
    decemberOfferBuy: "Get it for {amount} diamonds",
    decemberGiftClaim: "Claim free gift",
    decemberOfferConfirm: "Confirm offer",
    decemberOfferInsufficient: "Not enough diamonds for this offer.",
    decemberOfferAlreadyPurchased: "You have already purchased this pack.",
    decemberOfferUnavailable: "This offer is not available right now.",
    decemberGiftClaimed: "The Christmas Gift has already been claimed on this account.",
    decemberOfferPurchased: "Pack purchased and rewards added to your account.",
    decemberGiftReceived: "Christmas Gift claimed! Coins and skins added to your account.",
    decemberPassProgress: "Current Pass: level {current}/{maximum} → {target}/{maximum}",
    decemberPassComplete: "The current Pass is already at maximum level.",
    decemberPassAdjusted: "The number of Pass levels is automatically adjusted to the remaining space.",
    decemberPassAtMaximum: "Your Pass is already at the maximum level; the pack's other rewards are still included.",
    diamondOfferPurchaseTitle: "Confirm offer",
    yearEndPackDescription: "A ship, shield, and firework shots to celebrate the arrival of 2027.",
    yearEndPackBuy: "Buy pack · 1,000 diamonds",
    yearEndPackUnavailable: "The Year-End Pack will be available from December 1 through December 31.",
    yearEndPackOwned: "You already own all skins in the Year-End Pack.",
    yearEndPackPurchased: "Year-End Pack purchased! All three skins were added to your collection.",
    yearEndPackInsufficient: "You need 1,000 diamonds to buy the Year-End Pack.",
    yearEndPackConfirm: "Buy the Year-End Pack for 1,000 diamonds?",
    uncommonPackTitle: "Uncommon Pack",
    uncommonPackKicker: "UNCOMMON COLLECTION",
    uncommonPackDescription: "Five uncommon ships, five shields, and five shots, each in a different color.",
    uncommonPackBuy: "Buy pack",
    uncommonPackConfirm: "Buy the Uncommon Pack for 10,000 Neon Coins? Items you already own will not be duplicated.",
    uncommonPackPurchased: "Uncommon Pack purchased! The missing skins were added to your collection.",
    uncommonPackOwned: "You already own all skins in the Uncommon Pack.",
    uncommonPackInsufficient: "You need 10,000 Neon Coins to buy the Uncommon Pack.",
    gameVersion: "Game version",
    scheduledUpdateKicker: "NEW YEAR UPDATE · VERSION 1.2",
    scheduledUpdateTitle: "Game update in progress",
    scheduledUpdateCopy: "We're preparing the Neon Solar event and version 1.2 skill upgrades. Game access will return when maintenance is complete.",
    scheduledUpdateWindow: "Maintenance: Dec 31, 2026, 11 PM – Jan 1, 2027, 2 AM (Brasilia time).",
    scheduledUpdateCountdown: "Expected return in",
    masterPanel: "Master panel",
    masterPanelHint: "Restricted to the account that administers the game.",
    localMigrationCountdown: "Migrate your account to Firebase within {time}. After the deadline, this account's local data will be deleted.",
    localMigrationExpired: "The migration deadline passed; this account's local data was removed.",
    adminPanelHint: "Banned accounts can be restored from this screen.",
    creatorAdminTitle: "Official content creators",
    creatorAdminHint: "Search by player name or ID to grant or remove creator status.",
    creatorSearch: "Find player", creatorSearchNotFound: "Player not found.",
    creatorSearchError: "Enter a valid player name or ID.",
    creatorGrant: "Grant Official Creator", creatorRevoke: "Remove Official Creator",
    creatorGranted: "Official Creator status granted. The 5,000 diamonds are awarded only once.",
    creatorRevoked: "Status removed. Previously granted skins and diamonds were kept.",
    creatorAdminOnly: "Only permanent administrators can change creator status.",
    creatorStatus: "Official Content Creator",
    adminPlayerActions: "Admin actions", giftType: "Gift type",
    skinGift: "Skin",
    profileFrameGift: "Profile banner / frame",
    nameColorGift: "Name color",
    giftAmount: "Amount", sendGift: "Send gift",
    adminGiftReceived: "Gift sent by the administrator.",
    adminGiftCoins: "Admin gift: {amount} Neon Coins",
    adminGiftDiamonds: "Admin gift: {amount} diamonds",
    adminGiftSkin: "Admin gift: {name} skin",
    adminGiftProfileFrame: "Admin gift: {name} banner/frame",
    adminGiftBadge: "Admin gift: {name} badge",
    adminGiftNameColor: "Admin gift: {name} name color",
    giftSent: "Gift sent to the player's inbox.",
    adminActionSuccess: "Admin action completed.",
    removeFromRanking: "Remove from leaderboard", banAccount: "Ban account",
    unbanAccount: "Unban account", bannedPlayers: "Banned accounts",
    refreshBanned: "Refresh list", noBannedPlayers: "No banned accounts.",
    adminAlreadyActive: "Admin mode is already active on another device.",
    eventsEmpty: "No events are available right now.", eventStartsIn: "Starts in", eventEndsIn: "Ends in",
    eventDateRange: "Starts: {start} · Ends: {end}",
    viewEvent: "View event", eventActive: "Event active", eventUpcoming: "Coming soon",
    eventLocked: "Scheduled event", eventPhase: "Phase {number}", eventDates: "{start} to {end}",
    eventScoreTargets: "Score targets", eventTargetReached: "Completed", eventTargetPending: "Pending",
    eventScoreSummary: "Cumulative score: {score}", playEvent: "Play event",
    eventBossReward: "Christmas boss: +{score} points",
    eventPhaseReward: "Reward: {name}",
    eventYetiProgress: "Phases completed: {completed}/{total}",
    eventCompleted: "You completed this event!",
    runSummaryEventPhase: "Event phase: {phase}/{total}",
    runSummaryEventPhaseTargets: "Targets completed in this phase: {completed}/{total}",
    eventYetiReward: "Final reward: Yeti Legend legendary badge + 1,000 diamonds",
    eventYetiCompletedNoRewards: "Event complete! You can play again, but there are no more rewards.",
    eventYetiPhaseStatusComplete: "Completed",
    eventYetiPhaseStatusCurrent: "Available now",
    eventYetiPhaseStatusLocked: "Locked",
    eventYetiDifficultyEasy: "Easy",
    eventYetiDifficultyMedium: "Medium",
    eventYetiDifficultyHard: "Hard",
    eventYetiDifficultyImpossible: "Impossible",
    eventYetiHordeCount: "{difficulty}: {count} enemies",
    eventYetiBossInfo: "Impossible: YETI · {health} health",
    eventYetiPhaseReward: "Yeti Legend legendary badge + 1,000 diamonds",
    eventYetiStageHorde: "Phase {phase} · {difficulty}",
    eventYetiStageBoss: "Phase {phase} · Impossible — YETI",
    eventYetiEnemiesDefeated: "{defeated}/{target} enemies defeated",
    eventYetiBossHealth: "{health}/{maximum} health",
    eventYetiBossDefeated: "YETI defeated! Phase complete.",
    eventYetiPhaseCompleted: "Event phase {phase} completed.",
    eventYetiRewardGranted: "Event complete! Legendary badge and +{amount} diamonds.",
    eventYetiPhaseProgress: "Phases completed: {completed}/{total}",
    eventYetiPhaseWon: "YETI defeated — phase complete.",
    eventYetiPhaseLost: "Phase not completed; try again.",
    eventGameOverCopy: "Cumulative event score: {score}",
    eventNotAvailable: "This event is not available to play right now.",
    eventTicketReward: "Reward: {amount} Neon Tickets",
    closeCallProgress: "Phases completed: {completed}/{total}",
    closeCallSegment: "Phase {phase} · Part {segment}/2",
    closeCallTimeLeft: "Time left: {seconds}s",
    closeCallIntro: "One life. Endless horde at 500 px/s. Common enemies only chase when close; kamikazes always pursue.",
    closeCallChoiceTitle: "Choose a power-up for the next part",
    closeCallChoiceTimer: "Choose within {seconds}s",
    closeCallChoiceUsed: "Already used in this attempt",
    closeCallRestorePowerUp: "Restore for one choice · {amount} diamonds",
    closeCallPowerUpSelected: "{name} activated for this part.",
    closeCallPowerUpDamageReduction: "Damage reduction",
    closeCallRetryWait: "Retry in {time}, or pay {amount} diamonds to restart this phase.",
    closeCallRetryReady: "You can retry from the beginning of this phase.",
    closeCallRetryPay: "Retry now · {amount} diamonds",
    closeCallRetryPaid: "Retry unlocked. Restarting the phase.",
    closeCallRetryInsufficient: "You need {amount} diamonds to retry now.",
    closeCallCompleted: "Event complete · My Last Breath skill unlocked.",
    closeCallFinalReward: "Final reward: Last Warrior legendary badge + My Last Breath skill",
    closeCallPhaseStart: "Phase {phase} started. Survive both parts.",
    closeCallNoPowerUps: "All choices have been used. The next part will start without a power-up.",
    lastBreathTitle: "My Last Breath",
    lastBreathDescription: "When your normal lives run out, you gain extra white lives. The skill starts at 30 seconds and gains 4 seconds per level; power-ups disappear during this time.",
    lastBreathLevel: "Level {level}/13",
    lastBreathDuration: "Duration: {seconds} seconds",
    lastBreathUpgrade: "Upgrade skill",
    lastBreathUpgradePrice: "{coins} Neon Coins · {cards} cards",
    lastBreathCardProgress: "{available}/{required} cards",
    lastBreathMaximum: "Maximum level reached.",
    lastBreathUpgradeSuccess: "My Last Breath upgraded to level {level}.",
    skillCards: "skill cards",
    skillCardOdds: "{amount} skill cards",
    lastBreathActive: "MY LAST BREATH",
    shipSkillsTitle: "Skills",
    shipSkillCategoryShip: "Ship skills",
    shipSkillCategoryShield: "Shield skills",
    shipSkillCategoryShot: "Shot skills",
    shipSkillCategoryHintShip: "See the four mythic abilities, each requiring a specific skin, and configure Last Breath separately.",
    shipSkillCategoryHintShield: "This category is independent. No shield skills are available yet.",
    shipSkillCategoryHintShot: "This category is independent. No shot skills are available yet.",
    shipSkillSpecialHint: "Each special ability is linked to its ship.",
    shipSkillDescriptionFlame: "Eliminates up to 100 enemies at once. Against bosses, deals damage equal to 75% of their maximum health.",
    shipSkillDescriptionIce: "Freezes all enemies for 50 seconds and clears enemy projectiles.",
    shipSkillDescriptionVoid: "After defeating two bosses, grants invulnerability for 40 seconds.",
    shipSkillDescriptionExplosive: "Eliminates up to 100 enemies at once. Against bosses, deals damage equal to 50% of their maximum health.",
    shipSkillSpecialEquip: "Equip",
    shipSkillSpecialEquipped: "Equipped",
    shipSkillSpecialReady: "Available to equip.",
    shipSkillSpecialLocked: "Obtain the linked ship to unlock this skill.",
    shipSkillSpecialHullLocked: "The Ice ship requires more than four hull lives.",
    shipSkillNoShieldAbilities: "No shield skills have been released yet.",
    shipSkillNoShotAbilities: "No shot skills have been released yet.",
    shipSkillLastBreathTarget: "Skin selected for Last Breath: {skin}.",
    shipSkillLastBreathNoTarget: "Choose a ship on the Skins screen using its + button.",
    shipSkillLastBreathHint: "Choose a ship on the Skins screen using its + button.",
    shipSkillUnlockHint: "Complete all 11 By a Hair phases to unlock this skill.",
    shipSkillSelectShip: "Choose an epic, legendary, or mythic ship to configure.",
    shipSkillEquip: "Equip",
    shipSkillEquipped: "Skill equipped on this ship",
    shipSkillUnavailable: "This skill has not been unlocked yet.",
    gameProgressRanking: "CASUAL LEADERBOARD",
    gameProgressLoading: "Loading leaderboard...",
    gameProgressTarget: "points to pass {name}",
    gameProgressTopOne: "TOP 1",
    gameProgressEventPhase: "Phase {phase}",
    gameProgressEventRemaining: "points to the next goal",
    gameProgressEventComplete: "EVENT COMPLETE",
    gameProgressUnavailable: "Leaderboard unavailable: {message}",
    eventBossDefeated: "Christmas boss defeated! +5,000 points",
    eventProgressSaved: "Run ended. Event progress was saved.",
    eventDetailsTab: "Event", eventShopTab: "Frost shop",
    frostTokenBalance: "Ice crystal tokens",
    frostTokenCollected: "+{amount} ice crystal tokens",
    frostCoinPack: "{amount} Neon Coins pack · {price} tokens",
    frostTokenBoost: "3x token bonus for 1 day · {price} tokens",
    frostBoostActive: "3x bonus active until {date}",
    frostShopBuy: "Buy", frostShopOwned: "Owned", frostShopInsufficient: "Not enough tokens",
    frostSkinPurchased: "Frost skin added to your collection.",
    frostCoinsPurchased: "Neon Coins pack redeemed.",
    frostBoostPurchased: "3x bonus activated for 24 hours.",
    frostShopInactive: "The shop opens with the event on December 1.",
    ornamentEvolution: "Evolution: {stage} · +{bonus}% damage · {progress}/500 points",
    ornamentRed: "Red", ornamentGreen: "Green", ornamentGold: "Gold", ornamentSilver: "Silver",
    badges: "Badges", badgesHint: "Collect hexagonal badges and see how to earn them.",
    badgeLocked: "Not earned yet", badgeEarned: "Earned on {date}",
    profile: "Profile", profileHint: "Equip up to three earned badges. Your selection is verified and saved to your online account.",
    showResources: "My resources", ownResources: "Account resources",
    friends: "Friends", friendsHint: "Add friends by account ID or player name.",
    friendSearchType: "Find by", friendById: "Account ID", friendByUsername: "Account name",
    friendIdentifier: "Name or ID", addFriend: "Add friend", friendRequestSent: "Friend request sent.",
    friendRequests: "Friend requests", friendRequestsEmpty: "No pending requests.",
    friendAccept: "Accept", friendDecline: "Decline", friendRequestPending: "Request sent",
    friendViewProfile: "View profile", friendRemove: "Remove friend", friendListEmpty: "You don't have any friends yet.",
    friendInboxRequest: "{username} sent you a friend request.",
    friendRequestAccepted: "Friend request accepted.", friendRequestDeclined: "Friend request declined.",
    friendRemoved: "Friend removed.", friendProfileInventory: "Collection visible to friends",
    friendOwnedSkins: "Skins: {amount}", friendPassLevel: "Neon Pass · level {level}",
    friendPassGold: "Gold track unlocked", friendPassSilver: "Silver track",
    giftBattlePass: "Gift Neon Gold Pass", friendGiftOwned: "Gold Pass already unlocked",
    giftPassCost: "Send for 600 diamonds?",
    giftPassSuccess: "Neon Gold Pass sent to your friend.", giftPassAlreadyOwn: "This friend already owns the Gold Pass.",
    friendGiftInsufficient: "You need 600 diamonds to gift the Pass.",
    friendOnly: "This profile and collection are only available to friends.",
    profileNoSkins: "No skins in the collection.",
    storePackages: "Packages", lootBoxes: "Loot Boxes",
    specialBoxKicker: "SPECIAL BOX · DECEMBER 8–24",
    specialBoxTitle: "Initial Special Box!",
    specialBoxDates: "Available December 8–24, 2026.",
    specialBoxOdds: "Each Mythic skin has a 3.1% chance. Coin rewards range from 100 to 100,000.",
    spinOne: "Spin x1 · {amount} diamonds", spinTen: "Spin x10 · {amount} diamonds",
    spinNow: "Spin now", specialBoxConfirm: "Spin x{amount} and receive the rewards? This cannot be undone.",
    specialBoxInsufficient: "You don't have enough diamonds for this spin.",
    specialBoxUnavailable: "The Special Box will be available December 8–24, 2026.",
    specialBoxResults: "Rewards received: {amount}.", specialBoxDuplicate: "Duplicate skin converted to 100 coins.",
    abilityFlame: "Flame", abilityIce: "Ice", abilityVoid: "Black Circle", abilityExplosive: "Explosive",
    abilityUse: "Use ability", abilityReady: "Ability ready · H", abilityCharging: "Charging ability · {seconds}s",
    abilityWaitBoss: "Defeat two bosses to unlock this ability.",
    abilityNotReady: "The ability is still charging.", abilityNeedLives: "You need more lives to use this ability.",
    iceHullRequirement: "The Ice ship requires a hull upgrade above four.",
    abilityFrozen: "Enemies frozen · {seconds}s", abilityFireUsed: "Flame activated! Enemies were hit.",
    abilityIceUsed: "Ice activated! Enemies are frozen for 50 seconds.",
    abilityVoidUsed: "Black Circle activated! You are invulnerable for 40 seconds.",
    abilityExplosiveUsed: "Explosion activated! Enemies were hit.",
    profileChecking: "Checking badges saved to your account...",
    profileLoaded: "Profile verified in the database.",
    profileDatabaseRequired: "This profile needs a connected account to verify and save badges.",
    profileBadgeSaveSuccess: "Badges verified and saved to your account.",
    profileBadgeLimit: "You can equip up to three badges.",
    profileBadgeUnavailable: "This badge is not registered to your online account yet.",
    profileBadges: "Equipped badges", profileBadgeCollection: "Earned badges",
    nameColors: "Name colors", nameColorsHint: "Black, white, and gray are free. Other colors cost 1,000 Neon Coins.",
    nameColorSelect: "Use color", nameColorSelected: "Selected",
    nameColorBuy: "Buy · 1,000 Neon Coins", nameColorPurchased: "Color purchased and selected.",
    nameColorInsufficient: "You need 1,000 Neon Coins to buy this color.",
    nameColorPassUnlock: "Unlocked in the Gold Pass at level 25.",
    nameColorBlack: "Black", nameColorWhite: "White", nameColorGray: "Gray",
    nameColorPurple: "Purple", nameColorGreen: "Green", nameColorYellow: "Yellow",
    nameColorBlue: "Blue", nameColorGold: "Gold",
    skinTrialUntil: "Trial until {date}",
    profileNoBadges: "No badges earned yet.",
    equipBadge: "Equip", unequipBadge: "Remove",
    messages: "Messages", rewards: "Rewards", specialPackages: "Special packages",
    yearEndPack: "Year-End Pack", yearEndPackKicker: "SPECIAL EDITION · 2027",
    yearEndPackDates: "Available December 1 through December 31",
    patchMessageUpcomingTitle: "Christmas update 1.1 is coming",
    patchMessageUpcomingBody: "The Christmas 1.1 update arrives December 1 with the Neon Pass and Christmas events.",
    patchMessageReleasedTitle: "Christmas update 1.1 is here",
    patchMessageReleasedBody: "Update 1.1 has arrived with NEON Login, the Neon Pass, Christmas events, and the Year-End Pack.",
    patchMessage12ReleasedTitle: "Neon Solar update 1.2 is here",
    patchMessage12ReleasedBody: "Version 1.2 is here with the Neon Solar event, skill cards, and My Last Breath upgrades.",
    promoCode: "Promo code", redeemCode: "Redeem code",
    promoCodeInvalid: "This code is invalid or inactive.", promoCodeUsed: "This code has already been redeemed on this account.",
    promoCodeSuccess: "Code redeemed! Your reward is waiting in the inbox.",
    debugCodeSuccess: "Debug mode enabled. The button is now available at the top.",
    rankedCodeSuccess: "Ranked mode unlocked for this account!",
    promoCodePublicNotice: "Promo codes are public and should not be used to grant privileged access.",
    changeUsername: "Change name", usernameChangeHint: "Your name can be changed once every 30 days.",
    usernameChangeNext: "You can change your name again on {date}.",
    usernameChangeSuccess: "Name changed. You can change it again in 30 days.",
    usernameChangeInvalid: "Use 3–20 letters, numbers, hyphens, or underscores.",
    usernameChangeCooldown: "You can change your name only once every 30 days.",
    usernameChangeCloudRequired: "Connect your account to the cloud to change your name.",
    edit: "Edit", save: "Save", infinite: "∞",
    promoRewardDetails: "{title} · code {code}.",
    luckDropLabel: "LUCK BOX", luckDropTitle: "Luck Drop",
    luckDropHint: "Win the Blue Light Set, Neon Coins, or starting ability charges.",
    luckDropOdds: "The Blue Light Set has a 1.4% chance. No event, Pass, or diamond-store skins.",
    starsDropBoxKicker: "PLANETARY LOOT BOX",
    starsDropBoxHint: "Mythic planet sets, diamonds, Neon Coins, and ability charges.",
    starsDropOdds: "Saturn has a 1.1% chance; each planet reward grants its complete set.",
    giantRouletteTitle: "Giants' Roulette",
    giantRouletteDates: "PAID EVENT · AVAILABLE JANUARY 14–26",
    giantRouletteHint: "Spin for 45 diamonds. Each Pop-Star prize grants its ship, shield, and shot; tickets, a frame, and Gold Luck are also available.",
    giantRouletteOdds: "Each Pop-Star set: 0.3%; tickets: 11%; frame: 35%; Gold Luck: 53.1%.",
    giantRouletteTickets: "Neon Tickets: {amount} · valid only during this edition.",
    giantRouletteTicketsLabel: "Neon Tickets",
    giantRouletteSpinOne: "Spin x1 · {cost}",
    giantRouletteSpinTen: "Spin x10 · {cost}",
    giantRouletteTicketCost: "{amount} Neon Ticket(s)",
    giantRouletteConfirm: "Confirm {quantity} Giants' Roulette spin(s)?",
    giantRouletteSpinning: "The roulette is spinning...",
    giantRouletteBefore: "Giants' Roulette starts January 14, 2027.",
    giantRouletteEnded: "This Giants' Roulette edition has ended.",
    giantRouletteInsufficient: "Not enough balance for this spin.",
    giantRouletteReceivedSet: "Complete set received.",
    giantRouletteDuplicateSet: "Duplicate set converted into {amount} diamonds.",
    giantRouletteReceivedFrame: "Pop-Star frame received.",
    giantRouletteDuplicateFrame: "Duplicate frame converted into {amount} diamonds.",
    giantRouletteReceivedTickets: "{amount} Neon Ticket(s) received.",
    giantRouletteReceivedCoins: "{amount} Neon Coins received.",
    giantRouletteGoldLuck: "Gold Luck",
    starsDropSpinTotal: "Spin {quantity} · {amount} diamonds",
    starsDropDates: "AVAILABLE JANUARY 1–14",
    starsDropUnavailable: "The Stars is available from January 1 through January 14.",
    starsDropEnded: "This edition of The Stars has ended.",
    buyLuckDrop: "Spin · {amount}",
    luckDropConfirmTitle: "Spin the Luck Drop?", luckDropConfirmHint: "Are you sure you want to spin the Luck Drop?",
    starsDropConfirmTitle: "Spin The Stars?", starsDropConfirmHint: "Are you sure you want to open The Stars box?",
    starsDropSpinning: "Opening The Stars...",
    spinQuantity: "Number of spins", spinLuckDropMultiple: "Buy {quantity} spins · {amount} coins",
    specialBoxSpinTotal: "Buy {quantity} boxes · {amount} diamonds",
    luckDropPrice: "Price", spinLuckDrop: "Spin · {amount}",
    luckDropOpened: "Luck Drop opened!", luckDropSpinning: "Luck Drop is spinning...",
    luckDropInboxHint: "The reward will be added to your account.",
    luckDropExclusive: "Luck Drop exclusive",
    viewRewards: "View rewards", diamondStore: "Diamond store",
    diamondStoreHint: "Buy diamonds using your Neon Bank balance. In-game purchases do not receive the external bonus.",
    buyDiamonds: "Buy diamonds", diamondsAmount: "{amount} diamonds", moneyVoidCost: "Costs {amount} via Neon Bank",
    accuracyGame: "Accuracy minigame", minigameLabel: "ACCURACY CHALLENGE",
    accuracyHint: "Every 6 hours, hit the moving target at the center to add 100 to Neon Bank.",
    startAttempt: "Start attempt", accuracyReady: "An attempt is available now.",
    accuracyCooldown: "Next attempt in {time}", accuracyActive: "Click when the target passes through the center!",
    accuracyHit: "Hit! 100 Money-Void was added to Neon Bank.",
    accuracyMiss: "Miss! Try again when the cooldown ends.",
    accuracyMissed: "Time ran out. Try again in 6 hours.",
    inboxMessagesEmpty: "No messages yet.", inboxRewardsEmpty: "No promo code rewards.",
    claimReward: "Claim", rewardClaimed: "Claimed", inboxWelcomeTitle: "Welcome to Neon Void",
    inboxWelcomeBody: "Your account is ready. Promo code rewards appear in the Rewards tab.",
    luckDropSkinReward: "Skin received: {name} ({rarity}).",
    luckDropCoinsReward: "Reward: {amount} Neon Coins ({rarity}).",
    diamondPurchaseTitle: "Buy {amount} diamonds?", diamondsPurchased: "Diamonds added to your wallet!",
    insufficientMoneyVoid: "Your Neon Bank balance is too low to buy this pack.",
    luckDropInsufficientCoins: "You need 1,000 Neon Coins to open a Luck Drop.",
    coinSkinShop: "Basic skins", coinSkinShopHint: "Simple skins for Neon Coins, organized by category and rarity.",
    coinSkinBuy: "Buy · {amount} coins", coinSkinOwned: "In collection",
    coinSkinPurchaseFailed: "Unable to purchase this skin.",
    passPresaleKicker: "PRESALE · LAST 24 HOURS",
    passPresaleTitle: "The Sun Pass Presale",
    passPresaleCopy: "Neon-blue Tempest set, Gold Pass, and 15 levels of The Sun Pass.",
    passPresaleReward: "Includes the complete Tempest set and 300 diamonds back.",
    passPresaleBuy: "Buy presale · 750 diamonds",
    passPresaleUnavailable: "The presale is available during the final 24 hours before the Pass opens.",
    passPresalePurchased: "Presale redeemed: Gold Pass, 15 levels, and items granted!",
    passPresaleAlreadyPurchased: "The Pass presale has already been purchased.",
    passPresaleInsufficient: "You need 750 diamonds for the presale.",
    shieldTime: "Shield time",
    rewardBalanceError: "The balance limit was reached; the reward could not be applied.",
    restart: "Play again", mainMenu: "Main menu", giveUp: "Give up and return to menu",
    pauseSettings: "Settings", returnToGame: "Return to game",
    gameHint: "Move mouse or touch to move · Auto-fire every 500 ms · Esc pauses",
    paused: "Game paused", pausedCopy: "Take a breath. Space will still be here.", activeMissions: "Active missions",
    allRunMissionsComplete: "Run objectives complete. Giving up discards this progress.",
    gameOver: "Game over", gameOverCopy: "Score: {score} · Coins earned: {coins}",
    shieldActive: "Shield active", tripleShot: "Triple shot", missionComplete: "Mission complete",
    missionCompleteToast: "All six daily missions complete! You earned a Luck Drop.",
    missionCycle: "Mission cycle {number}", timerUntil: "New missions in",
    timerComplete: "Complete all six missions to earn a daily Luck Drop.",
    missionDone: "Completed", debugPanel: "Debug panel",
    debugDescription: "Tools to validate the game state.", runChecks: "Run checks",
    completeMissions: "Complete current missions", resetProgress: "Clear local progress",
    testShield: "Test shield power-up", testTriple: "Test triple shot", testPassToken: "Test pass token",
    testGameOver: "Simulate game over (250 points)",
    resetCoins: "Reset coins",
    grantTestCoins: "Add 25,000 test coins",
    accountSystem: "NEON VOID ACCOUNT", welcomeBack: "Sign in to your account", login: "Sign in",
    register: "Create account", playerName: "Player name", password: "Password", emailAddress: "Email",
    loginIdentifier: "Cloud account email or old local player name",
    guestContinue: "Continue as guest",
    guestAccountHint: "Temporary account: progress is lost when you sign out or clear browser data.",
    guestPlayer: "Guest",
    guestStarted: "Guest session started. Progress will not be saved.",
    guestCloudFeaturesHint: "This area requires a connected account. Guests can browse but cannot use online features.",
    accountPersistenceHint: "Accounts created with an email are saved in the cloud. Sign in with the same email and password after clearing browser data. Older local accounts must be migrated in Settings first.",
    cloudMigration: "Migrate local account", cloudMigrationTitle: "Migrate account to Firebase",
    cloudMigrationHint: "Link this local account to Firebase and sync its progress. Then sign in with the cloud email and password to recover it in another browser.",
    cloudMigrationButton: "Migrate to cloud", localPassword: "Current local account password",
    newCloudPassword: "New cloud account password", cloudMigrationSuccess: "Account migrated and synced with Firebase.",
    cloudMigrationAlreadyDone: "This account is already linked to Firebase.",
    cloudApiUnavailable: "Could not connect to the account service. Please try again.",
    gameDataLoadError: "The game could not start right now. Refresh the page and try again.",
    playerId: "Player ID",
    passwordHint: "Use at least 10 characters. Accounts use Firebase Authentication; keep your email and password safe.",
    backupImport: "Import JSON account", backupImportHint: "Local backups restore this copy. If the backup is from a cloud account, it reconnects and loads the latest online progress.",
    backupImportButton: "Import account", backupFile: "Encrypted backup file",
    backupFileRequired: "Choose a JSON backup file.",
    backupInvalid: "Invalid backup or wrong password. Check your details and try again.",
    backupImported: "Backup imported. Your account is ready on this device.",
    backupCloudRestored: "Cloud account reconnected; the latest progress has been loaded.",
    exportAccount: "Export JSON account", exportHint: "Create an extra encrypted backup. Cloud accounts are recovered by signing in with email and password.",
    accountCloudHeading: "Account saved in the cloud",
    accountCloudSaved: "This account is saved in the cloud. Sign in with its registered email and password in another browser.",
    exportAccountButton: "Export backup", backupExportTitle: "Export encrypted account",
    backupExportHint: "Confirm your password. It encrypts the file and is not included in it.",
    backupExported: "Encrypted backup exported.",
    evolution: "Upgrades", evolutionsHint: "Each upgrade goes up to level 10. The first level costs 100 coins; later prices are random.",
    upgradeDamage: "Ship damage", upgradeHull: "Ship health", upgradeShield: "Shield capacity",
    level: "Level", damageValue: "damage per shot", hullValue: "lives", hullValueSingular: "life",
    shieldValue: "hits absorbed", shieldValueSingular: "hit absorbed",
    upgrade: "Upgrade", maxLevel: "Max level", upgradePurchased: "Upgrade purchased!",
    bossAlert: "BOSS APPROACHING: {name}!", bossShielded: "Defeat the guardians to hit the boss",
    bossVulnerable: "BOSS VULNERABLE", bossHealth: "BOSS HEALTH", bossDefeated: "Boss defeated!",
    guardians: "Guardians", testBoss: "Test boss",
    faq: "Game FAQ", openFaq: "Open FAQ",
    faqAcknowledgement: "I read the FAQ and understand that accounts use Firebase and the store uses virtual currencies only, with no real-money payments.",
    faqNotice: "The FAQ explains how the prototype currently works; there are no real-money payments.",
    faqSettingsHint: "Find answers about Firebase accounts and virtual currencies.",
    createAccount: "Create my account",
    deleteAccount: "Delete account and data", deleteAccountHint: "Permanently deletes your Firebase account and data saved in this browser.",
    deleteAccountConfirmTitle: "Confirm account deletion?",
    deleteAccountConfirmHint: "This action is permanent. Your Firebase account, public profile, balances, skins, inbox, and local mission data will be deleted and cannot be recovered.",
    confirmDelete: "Delete permanently", deleteAccountSuccess: "Account and data deleted.",
    deleteAccountError: "Could not delete the account.",
    localDataDeleteError: "The account was deleted, but this browser's mission progress could not be removed.",
    localStorageUnavailable: "Could not access this browser's local storage.",
    cryptoUnavailable: "This browser does not provide secure cryptography. Open the game over HTTPS or localhost.",
    usernameExists: "That player name is already in use.",
    invalidCredentials: "Incorrect email, legacy player name, or password.",
    faqRequired: "Confirm that you read the FAQ to create an account.",
    offerExpired: "The Starter Pack offer has expired.",
    logout: "Sign out", newAccountOffer: "NEW ACCOUNT OFFER", viewOffer: "View pack",
    yourBalance: "Your balance", packageCost: "Pack price", balanceAfter: "Balance after purchase",
    purchaseConfirmation: "CONFIRM PURCHASE", cancel: "Cancel", buy: "Buy",
    spendConfirmation: "CONFIRM SPEND", spendCost: "Cost", spendRemaining: "Remaining balance",
    spendDescription: "Review the cost and remaining balance before confirming.",
    spendConfirm: "Confirm spend", spendInsufficient: "Not enough balance to complete this spend.",
    close: "Close", noOffers: "There are no offers available for this account right now.",
    offerExpires: "Your offer expires in", packagePurchased: "Pack purchased and saved in the Vault.",
    packageExpired: "The Starter Pack offer has expired.", insufficientCoins: "You don't have enough coins to buy this pack.",
    accountCreated: "Account created! Keep your email and password safe.", loggedOut: "You signed out.",
    fullscreenUnavailable: "Could not enter fullscreen; the game will continue windowed.",
    gameStartError: "Could not start the game.",
    gameFinishError: "Could not save the game result in this browser.",
    leaderboard: "Leaderboard", leaderboardPrivacy: "Leaderboard privacy",
    leaderboardPrivacyHint: "Participation is optional; the shared leaderboard shows player name, badges, and high score.",
    joinLeaderboard: "Join shared leaderboard", state: "State", noState: "Do not share",
    leaderboardDisclaimer: "Shared between players. Scores come from the client and are not authoritatively validated against cheating.",
    national: "Global", regional: "State", leaderboardLoading: "Loading shared leaderboard...",
    leaderboardEmpty: "There are no participating players with a score yet.",
    leaderboardSaved: "Shared leaderboard preferences saved.",
    rankedProfileSaved: "NEON League profile visibility preference saved.",
    playerProfile: "Player profile", playerProfileScore: "High score: {score}",
    playerProfileBadges: "Equipped badges", playerProfileNoBadges: "No badges equipped.",
    playerNotFound: "Player not found.", selectPlayerHint: "Click to select; double-click or right-click to open the profile.",
    event: "EVENT", eventNotFound: "This event is no longer available.",
    eventLocked: "This skin belongs to an event and is still locked.",
    exitNotice: "To exit, close this browser tab.", progressReset: "Mission progress reset.",
    abandoned: "Run abandoned. This run's mission progress was not saved.",
    checkPassed: "PASS", checkFailed: "FAIL",
    clans: "Clans", clansHint: "Find a clan or create your own. Each clan can have up to 200 members.",
    clanDiscover: "Available clans", clanCreateTitle: "Create your clan", clanCreate: "Create clan",
    clanCreateDialog: "Create clan", clanName: "Clan name", clanDescription: "Description",
    clanCrest: "Starting crest", clanAccess: "Access", clanPublic: "Public - instant join",
    clanApproval: "Request approval", clanClosed: "Closed", clanCreateSubmit: "Create for 1,500 coins",
    clanCreateCostHint: "Creating a clan costs 1,500 Neon Coins. Its vault starts with 4,000 Neonites.",
    clanEmpty: "There are no clans available yet.", clanAccessApprovalLabel: "Approval required",
    clanFull: "Full", clanJoin: "Join", clanRequestJoin: "Request to join",
    clanOwn: "Your clan", clanNoDescription: "No description.", clanMemberCount: "{count}/200 members",
    clanGuildCoinLabel: "Neonites", clanSaveSettings: "Save settings",
    clanNameEditHint: "Renaming costs 50 Neonites.",
    clanLeave: "Leave clan", clanMembers: "Members", clanLeader: "Leader",
    clanOverviewMembers: "Members", clanOverviewTrophies: "Trophies",
    clanOverviewVault: "Clan vault", clanOverviewBalance: "Your balance",
    clanMember: "Member", clanRequests: "Join requests",
    clanNoRequests: "No pending requests.", clanAccept: "Accept", clanDecline: "Decline",
    clanCreateSuccess: "Clan created!", clanRequestSent: "Request sent to the leader.",
    clanJoined: "You joined the clan!", clanSettingsSaved: "Clan settings saved.",
    clanLeft: "You left the clan.", clanUnavailable: "Clans are available in version 1.2.",
    clanTab: "Clan", clanOverview: "Overview", clanManagement: "Management",
    clanShop: "Clan shop", clanBattle: "Battle",
    clanWeeklyRanking: "Weekly ranking", clanHireAi: "Hire 15 AI players · 3,000 Neon Coins",
    clanBackDiscovery: "Back to clan browser",
    clanAiHired: "15 AI players hired", clanAiOfferPlaceholder: "Your offer in Neonites",
    clanAiOfferAction: "Negotiate with an AI clan", clanDistributeHeading: "Distribute vault Neonites",
    clanAiAsking: "Asking: {amount} Neonites", clanAiCounterAccept: "Accept {name} for {amount} Neonites",
    clanAmountPlaceholder: "Amount", clanDistribute: "Distribute",
    clanShopTitle: "Clan shop", clanYourBalance: "Your balance: {amount} Neonites",
    clanVaultBalance: "Vault: {amount} Neonites", clanBuyCrest: "Crest {name} · 100 Neonites",
    clanSkinPackBought: "Skin pack purchased", clanBuySkinPack: "Clan skin pack · 1,500 Neonites",
    clanUpgradeAttack: "Attack", clanUpgradeDefense: "Defense", clanUpgradeHealth: "Health",
    clanUpgradeFireRate: "Fire rate", clanUpgradeCard: "Buy cards · 25 Neonites each",
    clanCardQuantity: "Cards (1–100)",
    clanManagementNegotiation: "Negotiations", clanManagementAi: "AI clan",
    clanManagementTreasury: "Vault and distribution", clanManagementSettings: "General settings",
    clanUpgradeLevel: "level {level}/25 · {cards} cards",
    clanUpgradeNext: "Upgrade · {count} card(s)", clanUpgradeMax: "Maximum level",
    clanBattleTitle: "Daily battle · 6:00–6:05 PM (Brasília)",
    clanBattleHint: "The ship and diamond fight automatically. Prepare your levels before 6 PM.",
    clanBattleSchedule: "The ship and diamond fight automatically. {start}–{end} (Brasília). Prepare your levels before 6 PM.",
    clanLevelOption: "Level {level}", clanShipLabel: "Ship", clanEnemyLabel: "Enemy",
    clanAiLabel: "AI", clanRankingEntry: "{name}{ai} — {trophies} trophies{eligibility}",
    clanRankingReward: "{place}th place: {amount} Neonites",
    clanRankingPlace: "{place} place",
    clanBattleRefresh: "Refresh battle", clanPrepareDefense: "Prepare defense",
    clanBattleDone: "Battle complete", clanBattleActive: "Defending the base",
    clanBattlePreparing: "Base is being prepared", clanShipHealth: "Clan ship health",
    clanEnemyHealth: "Enemy health", clanBattleVictory: "Defense successful",
    clanBattleDamage: "The base took damage", clanEnemyLosango: "Diamond enemy",
    clanClaimDrop: "Claim Luck Drop", clanDropClaimed: "Luck Drop already claimed",
    clanBuySuccess: "Purchase completed in the Clan Shop.",
    clanPreparationSaved: "Defense prepared for battle.",
    clanClaimSuccess: "Luck Drop: {amount} Neonites added to your wallet.",
    clanDistributionSuccess: "Neonites distributed. This transfer cannot be undone.",
    clanAiAcquired: "AI clan acquired.", clanAiOfferAccepted: "Offer accepted: {name} is now part of your clan.",
    clanAiOfferDeclined: "{name} declined the offer.",
    clanAiCounterOffer: "Counteroffer: {amount} Neonites. Valid for 7 days.",
    clanAiChat: "Chat with AI leadership", clanAiChatPlaceholder: "Ask about price or members...",
    clanAiSend: "Send message",
    clanRealNegotiation: "Real clan negotiation", clanOfferAmount: "Your offer in Neonites",
    clanSendOffer: "Send offer", clanOfferStatusOpen: "Pending", clanOfferStatusCounter: "Counteroffer",
    clanOfferAccept: "Accept", clanOfferDecline: "Decline", clanOfferCounter: "Counteroffer",
    clanOfferMessage: "Message", clanOfferSendMessage: "Send",
    clanRankingNeedMembers: "needs 15 members or AI players",
  }
};

const STORAGE_KEYS = {
  settings: "neonVoid.settings",
  tutorial: "neonVoid.tutorial",
  missions: "neonVoid.missions",
  accounts: "neonVoid.accounts",
  activeAccount: "neonVoid.activeAccount",
  cloudSession: "neonVoid.cloudSession",
  adminSession: "neonVoid.adminSession"
};
const API_BASE_URL = (window.NEON_VOID_CONFIG?.apiBaseUrl || "").replace(/\/+$/, "");
const LOCAL_MIGRATION_GRACE_MS = 3 * 24 * 60 * 60 * 1000;
const CYCLE_MS = 24 * 60 * 60 * 1000;
const ACCURACY_COOLDOWN_MS = 6 * 60 * 60 * 1000;
const ACCURACY_ATTEMPT_MS = 8000;
const ACCURACY_REWARD_MONEY_VOID = 10000;
const SHOT_INTERVAL_MS = 500;
const INITIAL_LIVES = 3;
const MAX_UPGRADE_LEVEL = 10;
const MAX_CURRENCY_BALANCE = 10_000_000_000;
const MAX_MONEY_VOID_CENTS = MAX_CURRENCY_BALANCE * 100;
const MAX_GAME_SCORE = 10_000_000_000;
const ADM_BALANCE = MAX_CURRENCY_BALANCE;
const BOSS_INTERVAL_SECONDS = 70;
const FROST_TOKEN_EVENT_ID = "corrida-tokens-geada-2026";
const YETI_EVENT_ID = "natal-yeti-2026";
const SCORE_EVENT_ID = "pontuacao-neon-2027";
const CLOSE_CALL_EVENT_ID = "por-um-triz-2027";
const LAST_BREATH_SKILL_ID = "last-breath";
const LAST_BREATH_CARD_REQUIREMENTS = Object.freeze([2, 10, 35, 60, 100, 150, 225, 325, 450, 600, 800, 1000]);
const LAST_BREATH_BASE_DURATION_SECONDS = 30;
const LAST_BREATH_SECONDS_PER_LEVEL = 4;
const CLOSE_CALL_POWER_UPS = ["triple", "shield", "regeneration", "temporal-distortion", "titanic"];
const CLOSE_CALL_POWER_UP_NAMES = {
  triple: "tripleShot",
  shield: "abilityShield",
  regeneration: "powerupRegeneration",
  "temporal-distortion": "powerupTemporalDistortion",
  titanic: "closeCallPowerUpDamageReduction"
};
const CLOSE_CALL_RETRY_COOLDOWN_MS = 4 * 60 * 60 * 1000;
const CLOSE_CALL_RETRY_COST_DIAMONDS = 100;
const CLOSE_CALL_RESTORE_COST_DIAMONDS = 200;
const CLOSE_CALL_SHIELD_HP = 5;
const CLOSE_CALL_AGGRO_DISTANCE = 20;
const YETI_HORDE_SPAWN_INTERVAL_SECONDS = 0.6;
const BOSS_MAX_HEALTH = 150;
const GUARDIAN_MAX_HEALTH = 10;
const BOSS_GUARDIAN_COUNT = 3;
const BOSS_TYPES = [
  { id: "hexagon", health: 150, nameKey: "bossNameHexagon", code: "HEX", color: "#ff344f", accentColor: "#ffb8c2", attack: "spread", attackInterval: 1.15 },
  { id: "solar", health: 210, nameKey: "bossNameSolar", code: "SOL", color: "#ff8c28", accentColor: "#ffe178", attack: "aimed", attackInterval: 0.95 },
  { id: "prism", health: 280, nameKey: "bossNamePrism", code: "ICE", color: "#35d5ff", accentColor: "#d7fbff", attack: "fan", attackInterval: 1.5 },
  { id: "void", health: 380, nameKey: "bossNameVoid", code: "VOID", color: "#bd54ff", accentColor: "#f1b8ff", attack: "radial", attackInterval: 2 },
  { id: "demolition", health: 220, weight: 3, nameKey: "bossNameDemolition", code: "BOOM", color: "#ff8c28", accentColor: "#ffe178", attack: "explosive", attackInterval: 1.3 }
];
const RUN_MODIFIERS = [
  { id: "rapid-fire", nameKey: "modifierRapidFire", descriptionKey: "modifierRapidFireHint" },
  { id: "heavy-hitter", nameKey: "modifierHeavyHitter", descriptionKey: "modifierHeavyHitterHint" },
  { id: "extra-life", nameKey: "modifierExtraLife", descriptionKey: "modifierExtraLifeHint" },
  { id: "shield-battery", nameKey: "modifierShieldBattery", descriptionKey: "modifierShieldBatteryHint" },
  { id: "long-combo", nameKey: "modifierLongCombo", descriptionKey: "modifierLongComboHint" },
  { id: "score-boost", nameKey: "modifierScoreBoost", descriptionKey: "modifierScoreBoostHint" },
  { id: "magnet", nameKey: "modifierMagnet", descriptionKey: "modifierMagnetHint" },
  { id: "shield-finder", nameKey: "modifierShieldFinder", descriptionKey: "modifierShieldFinderHint" },
  { id: "slow-enemies", nameKey: "modifierSlowEnemies", descriptionKey: "modifierSlowEnemiesHint" },
  { id: "kamikaze-guard", nameKey: "modifierKamikazeGuard", descriptionKey: "modifierKamikazeGuardHint" },
  { id: "boss-breaker", nameKey: "modifierBossBreaker", descriptionKey: "modifierBossBreakerHint" },
  { id: "quick-charge", nameKey: "modifierQuickCharge", descriptionKey: "modifierQuickChargeHint" },
  { id: "triple-burst", nameKey: "modifierTripleBurst", descriptionKey: "modifierTripleBurstHint" },
  { id: "boss-repair", nameKey: "modifierBossRepair", descriptionKey: "modifierBossRepairHint" },
  { id: "extra-loot", nameKey: "modifierExtraLoot", descriptionKey: "modifierExtraLootHint" },
  { id: "lost-treasure", nameKey: "modifierLostTreasure", descriptionKey: "modifierLostTreasureHint" }
];
const ARENA_EVENT_TYPES = [
  "asteroids", "energy", "minefield", "laser-sweep", "gravity-well",
  "supply-drop", "enemy-rush", "combo-surge", "plasma-rain"
];
const ARENA_EVENT_LABEL_KEYS = {
  asteroids: "arenaEventAsteroids",
  energy: "arenaEventEnergy",
  minefield: "arenaEventMinefield",
  "laser-sweep": "arenaEventLaserSweep",
  "gravity-well": "arenaEventGravityWell",
  "supply-drop": "arenaEventSupplyDrop",
  "enemy-rush": "arenaEventEnemyRush",
  "combo-surge": "arenaEventComboSurge",
  "plasma-rain": "arenaEventPlasmaRain"
};
const BOSS_DAMAGE_REDUCTION = 0.5;
const BOSS_TELEGRAPH_SECONDS = 0.45;
const MODIFIER_SELECTION_SECONDS = 15;
const BOSS_ATTACK_RATE_MULTIPLIER = 0.8;
const BOSS_PROJECTILE_SPEED_MULTIPLIER = 1.25;
const MAX_SHIELD_HP = 90;
const SHIELD_PICKUP_HP = 15;
const MAX_ENEMY_SPEED = 800;
const TEMPORAL_DISTORTION_SCALE = 0.5;
const TITANIC_DURATION_SECONDS = 25;
const KAMIKAZE_SPAWN_CHANCE = 0.12;
const KAMIKAZE_FUSE_SECONDS = 1.2;
const KAMIKAZE_BLAST_RADIUS = 56;
const KAMIKAZE_EXPLOSION_SECONDS = 0.36;
const BALANCE_NEON_01 = Object.freeze({
  1: { bossHealth: 150, kamikazeExtra: 0, homingCount: 0, homingCycle: 1, bossExtraDamage: 0 },
  2: { bossHealth: 155, kamikazeExtra: 0, homingCount: 0, homingCycle: 1, bossExtraDamage: 0 },
  3: { bossHealth: 170, kamikazeExtra: 0, homingCount: 0, homingCycle: 1, bossExtraDamage: 0 },
  4: { bossHealth: 170, kamikazeExtra: 0, homingCount: 0, homingCycle: 1, bossExtraDamage: 0 },
  5: { bossHealth: 170, kamikazeExtra: 0, homingCount: 0, homingCycle: 1, bossExtraDamage: 0 },
  6: { bossHealth: 175, kamikazeExtra: 1, homingCount: 1, homingCycle: 1, bossExtraDamage: 1.5 },
  7: { bossHealth: 180, kamikazeExtra: 1.7, homingCount: 2, homingCycle: 3, bossExtraDamage: 1.7 },
  8: { bossHealth: 190, kamikazeExtra: 2.4, homingCount: 3, homingCycle: 4, bossExtraDamage: 3 },
  9: { bossHealth: 240, kamikazeExtra: 4.4, homingCount: 4, homingCycle: 5, bossExtraDamage: 5 },
  10: { bossHealth: 340, kamikazeExtra: 6, homingCount: 5, homingCycle: 6, bossExtraDamage: 6.3 }
});
const BACKUP_ITERATIONS = 250000;
const ENEMY_SCORE = 50;
const SCORE_PER_COIN_REWARD = 100;
const COINS_PER_REWARD = 10;
const SHIELD_DROP_CHANCE = 1 / 50;
const TRIPLE_SHOT_DROP_CHANCE = 1 / 20;
const DIAMOND_TOKEN_INTERVAL_SECONDS = 5;
const DIAMOND_TOKEN_DROP_CHANCE = 1 / 10;
const DIAMOND_TOKEN_REWARD = 10;
const TRIPLE_SHOT_DURATION_SECONDS = 15;
const TRIPLE_SHOT_MAX_DURATION_SECONDS = 99;
const REGENERATION_DROP_CHANCE = 0.03;
const TEMPORAL_DISTORTION_DROP_CHANCE = 0.05;
const TITANIC_DROP_CHANCE = 0.05;
const TEMPORAL_DISTORTION_DURATION_SECONDS = 7;
const COMBO_TIMEOUT_SECONDS = 3;
const COMBO_MAXIMUM = 50;
const ARENA_EVENT_INTERVAL_SECONDS = 30;
const ARENA_EVENT_DURATION_SECONDS = 15;
const STARTING_ABILITIES = [
  { id: "triple", title: "abilityTripleShot", description: "abilityTripleShotHint", duration: 30 },
  { id: "shield", title: "abilityShield", description: "abilityShieldHint", duration: 45 },
  { id: "extra-lives", title: "abilityExtraLives", description: "abilityExtraLivesHint", duration: 120 },
  { id: "x100", title: "abilityX100", description: "abilityX100Hint", duration: 60 }
];
const TUTORIAL_STEPS = [
  { icon: "👆", title: "tutorialMovementTitle", description: "tutorialMovementCopy" },
  { icon: "✦", title: "tutorialShootingTitle", description: "tutorialShootingCopy" },
  { icon: "◇", title: "tutorialPowerupsTitle", description: "tutorialPowerupsCopy" },
  { icon: "♥", title: "tutorialHudTitle", description: "tutorialHudCopy" },
  { icon: "Ⅱ", title: "tutorialPauseTitle", description: "tutorialPauseCopy" }
];
const SPECIAL_SHIP_ABILITIES = {
  "ship-special-flame": { id: "flame", duration: 190, cost: 4, icon: "🔥", color: "#ff7138" },
  "ship-special-ice": { id: "ice", duration: 120, cost: 0, icon: "❄️", color: "#a7edff" },
  "ship-special-void": { id: "void", duration: 30, cost: 2, icon: "◉", color: "#d27bff" },
  "ship-special-explosive": { id: "explosive", duration: 200, cost: 1, icon: "💥", color: "#ff6747" }
};
const LIGHTS_MODES = ["off", "fast", "slow", "steady"];
const SUN_STAGE_SKIN_IDS = new Set(["ship-sun-white", "ship-sun-red-giant"]);
function getLegacySunStage(ownedSkins, equippedSkinId) {
  const ownedStage = ownedSkins.includes("ship-sun-red-giant") ? 3
    : ownedSkins.includes("ship-sun-white") ? 2
      : 1;
  const equippedStage = equippedSkinId === "ship-sun-red-giant" &&
    ownedSkins.includes(equippedSkinId) ? 3
    : equippedSkinId === "ship-sun-white" && ownedSkins.includes(equippedSkinId) ? 2
      : 1;
  return Math.max(ownedStage, equippedStage);
}
const qualityLevels = ["minimum", "medium", "high"];
const skinCategories = ["ship", "shield", "shot"];
const defaultSkins = { ship: "ship-common", shield: "shield-common", shot: "shot-common" };
const NAME_COLORS = {
  black: { label: "nameColorBlack", css: "#5b5b63", price: 0 },
  white: { label: "nameColorWhite", css: "#ffffff", price: 0 },
  gray: { label: "nameColorGray", css: "#a7a5b4", price: 0 },
  purple: { label: "nameColorPurple", css: "#c27bff", price: 1000 },
  green: { label: "nameColorGreen", css: "#43ed87", price: 1000 },
  yellow: { label: "nameColorYellow", css: "#ffe45e", price: 1000 },
  blue: { label: "nameColorBlue", css: "#55b8ff", price: 1000 },
  gold: { label: "nameColorGold", css: "#ffd95a", price: 0 }
};
const DEFAULT_NAME_COLORS = ["black", "white", "gray"];
const NAME_COLOR_CLASS_NAMES = Object.keys(NAME_COLORS).map((color) => `name-color-${color}`);
const BATTLE_PASS_TRIAL_SKIN_IDS = new Set([
  "shot-candy-cane",
  "shield-christmas-lights",
  "ship-christmas-tree"
]);
let language = "pt-BR";
let missionData;
let skinData;
let storeData;
let eventData;
let badgeData;
let promoCodeData;
let battlePassData;
let originalBattlePassData;
let solarSystemBattlePassData;
let rankedLeagueData = null;
let rankedSkinData = null;
let profileFrameData = null;
let rankedModeActive = false;
let developmentModeActive = false;
let developmentSeasonStartAt = 0;
let rankedCatalogIntegrated = false;
let trainingRunPending = false;
let rankedRunPending = false;
let rankedRunActive = false;
let developmentAccountSnapshot = null;
let developmentMissionSnapshot = null;
let missionState = { cycle: 0, progress: {}, expiresAt: null };
let settings = { quality: "high", scoreAnimation: "smooth", language: "pt-BR", missionPopups: true, soundEffects: true, musicMuted: false, musicVolume: 45, musicTrack: "all", goldShieldRotates: false, canvasMode: "windowed" };
let tutorialStep = 0;
let tutorialContinuation = null;
let selectedSkins = { ...defaultSkins };
let ownedSkins = new Set(Object.values(defaultSkins));
let account = null;
let cloudSession = null;
let friendsData = { friends: [], incoming: [], outgoing: [] };
let friendsOwnerUid = null;
let friendsLoadInProgress = false;
let clanData = { clans: [], ownClan: null };
let activeClansTab = "discover";
let clanInitialViewPending = true;
let clanAiMarketCache = { clanId: "", clans: [] };
let clanAiMarketLoadingFor = "";
let clanBattleSnapshot = null;
let clanCatalog = [];
let clansOwnerUid = null;
let clansLoadInProgress = false;
let adminSessionToken = null;
let activeAdminProfileUid = null;
let activeAdminProfileBanned = false;
let adminGiftSyncErrorShown = false;
let cloudSyncTimer = null;
let cloudSyncInProgress = false;
let cloudSyncPending = false;
let missionOwnerId = null;
let missionStorageKey = STORAGE_KEYS.missions;
let coins = 0;
let diamonds = 0;
let moneyVoid = 0;
let activeSkinCategory = "ship";
let activeShipSkillCategory = "ship";
let selectedShipSkillSkin = "";
let shipSkillOnlyView = false;
let skinSortOrder = "asc";
let activeCoinSkinCategory = "ship";
let selectedBadgeId = null;
let selectedVaultItemId = null;
let pendingVaultAcquisition = null;
let pendingMissionVaultNavigation = false;
const vaultAcquisitionQueue = [];
let verifiedProfileBadges = null;
let profileStatusKey = null;
let profileStatusMessage = null;
let profileBadgeSaveInProgress = false;
let ownProfileRequestId = 0;
let activeLeaderboardScope = "national";
let activeCompetitionMode = "players";
let activeCollectionTab = "badges";
let leaderboardRequestId = 0;

function selectBattlePassCatalog(now = Date.now()) {
  const solarPassStart = Number.isFinite(solarSystemBattlePassData?.visibleFrom)
    ? solarSystemBattlePassData.visibleFrom
    : Date.parse(solarSystemBattlePassData?.visibleFrom);
  battlePassData = solarSystemBattlePassData &&
    Number.isFinite(solarPassStart) && now >= solarPassStart
    ? solarSystemBattlePassData
    : originalBattlePassData;
}
let profileRequestId = 0;
let activeInboxTab = "messages";
let activePublicProfile = null;
let activeFriendGiftUid = null;
let activeFriendResourceGiftUid = null;
let pendingSpecialLootQuantity = 0;
let pendingGiantRouletteQuantity = 0;
let pendingGiantRouletteUsesTickets = false;
let giantRouletteSpinInProgress = false;
let giantRouletteRotation = 0;
let pendingSpendConfirmation = null;
let spendConfirmationInProgress = false;
let pendingLuckDropQuantity = 1;
let pendingStoreDropKind = "luckDrop";
let pendingCoinSkinId = null;
let activeEventCountdown = null;
let weeklyCompetitionAdvancePromise = null;
let weeklyLeaderboardRefreshPromise = null;
let weeklyCompetitionRetryAt = 0;
let specialLootSpinInProgress = false;
let pendingDiamondPackageId = null;
let pendingDiamondSkinId = null;
let pendingDiamondOfferId = null;
let pendingStartEventId = null;
let selectedStartingAbility = null;
let accuracyAnimationId = 0;
let accuracyAttemptStartedAt = 0;
let accuracyAttemptActive = false;
let accuracyAttemptTimer;
let toastTimeout;
let offerTimer;
let passPresaleTimeout;
let diamondOfferTimeout;
let bossAlertTimeout;
let reviveOfferTimer = null;
let modifierOfferInterval = null;
let modifierOfferDeadline = 0;
let offeredModifiers = [];
let luckSpinTimeout;
let luckTickTimer;
let luckSpinAnimationId = 0;
let luckSpinInProgress = false;
let audioContext = null;
let audioUnavailableNotified = false;
let musicSource = null;
let musicGain = null;
let musicFilter = null;
let musicInGame = false;
const BACKGROUND_MUSIC_TRACKS = [
  "./MUSICAS/MusicaNatal.mpeg",
  "./MUSICAS/MusicaNatal2.mpeg",
  "./MUSICAS/MusicaNatal3.mpeg",
  "./MUSICAS/Neonloop.mpeg"
];
const JUKEBOX_PREVIEW_DURATION_MS = 15_000;
let jukeboxPreviewAudio = null;
let jukeboxPreviewTimeout = null;
const UI_BUTTON_SOUND = "./SONS/BotaoClicar.mpeg";
const STORE_ENTER_SOUND = "./SONS/EntrarNaLoja.mpeg";
const EVENTS_ENTER_SOUND = "./SONS/entraremeventos.mpeg";
const SKINS_ENTER_SOUND = "./SONS/entraremskins.mpeg";
const RANKED_ENTER_SOUND = "./SONS/EntrarModoRanqueado.mpeg";
const VAULT_ENTER_SOUND = "./SONS/EntrarCofre.mpeg";
const RANKING_ENTER_SOUND = "./SONS/EntrarRanking.mpeg";
const SHIP_EXPLOSION_SOUND = "./SONS/NaveEspacialExplosão.mpeg";
const SHIP_MOTOR_SOUND = "./SONS/NaveEspacialMotor.mpeg";
let backgroundMusicTrackIndex = 0;
let weeklyAiScores = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const t = (key) => translations[language]?.[key] || translations["pt-BR"]?.[key] || key;
const setPlayButtonsDisabled = (disabled) => {
  $$('[data-action="play"]').forEach((button) => { button.disabled = disabled; });
};
const backgroundMusic = $("#background-music");
backgroundMusic.loop = false;
const eventAudio = {
  bells: new Audio("./SONS/sinonatal.mpeg"),
  yetiLaser: new Audio("./SONS/tirolaser.mpeg"),
  button: new Audio(UI_BUTTON_SOUND),
  store: new Audio(STORE_ENTER_SOUND),
  events: new Audio(EVENTS_ENTER_SOUND),
  skins: new Audio(SKINS_ENTER_SOUND),
  ranked: new Audio(RANKED_ENTER_SOUND),
  vault: new Audio(VAULT_ENTER_SOUND),
  ranking: new Audio(RANKING_ENTER_SOUND),
  explosion: new Audio(SHIP_EXPLOSION_SOUND),
  motor: new Audio(SHIP_MOTOR_SOUND)
};
Object.values(eventAudio).forEach((audio) => { audio.preload = "auto"; });
eventAudio.motor.loop = true;
let eventAudioErrorNotified = false;

function playEventAudio(audioSource) {
  if (!settings.soundEffects) return;
  const playback = audioSource.cloneNode();
  const result = playback.play();
  if (result && typeof result.catch === "function") {
    result.catch((error) => {
      if (eventAudioErrorNotified) return;
      eventAudioErrorNotified = true;
      showToast(`${t("musicPlaybackError")} ${error.message}`);
    });
  }
}
function updateShipMotorAudio() {
  const motor = eventAudio.motor;
  if (!settings.soundEffects || !game?.running) {
    motor.pause();
    return;
  }
  if (!motor.paused) return;
  motor.currentTime = 0;
  const result = motor.play();
  if (result && typeof result.catch === "function") {
    result.catch((error) => {
      if (eventAudioErrorNotified) return;
      eventAudioErrorNotified = true;
      showToast(`${t("musicPlaybackError")} ${error.message}`);
    });
  }
}

function stopShipMotorAudio() {
  eventAudio.motor.pause();
}

function advanceBackgroundMusic() {
  if (settings.musicTrack === "all") {
    const trackCount = versionIsAtLeast(currentGameVersion(), RANKED_RELEASE_VERSION) ||
        (hasClanPreviewAccess() && account.redeemedPromoCodes.includes("NEONCLA"))
      ? BACKGROUND_MUSIC_TRACKS.length
      : BACKGROUND_MUSIC_TRACKS.length - 1;
    backgroundMusicTrackIndex = (backgroundMusicTrackIndex + 1) % trackCount;
  }
  backgroundMusic.src = BACKGROUND_MUSIC_TRACKS[backgroundMusicTrackIndex];
  if (!settings.musicMuted) void startBackgroundMusic();
}

backgroundMusic.addEventListener("ended", advanceBackgroundMusic);

function stopJukeboxPreview() {
  clearTimeout(jukeboxPreviewTimeout);
  jukeboxPreviewTimeout = null;
  if (!jukeboxPreviewAudio) return;
  jukeboxPreviewAudio.pause();
  jukeboxPreviewAudio = null;
}

function renderJukebox() {
  const list = $("#jukebox-track-list");
  const loopAvailable = versionIsAtLeast(currentGameVersion(), RANKED_RELEASE_VERSION) ||
    (hasClanPreviewAccess() && account.redeemedPromoCodes.includes("NEONCLA"));
  const trackKeys = ["musicTrackNatal1", "musicTrackNatal2", "musicTrackNatal3"];
  if (loopAvailable) trackKeys.push("musicTrackLoop");
  list.replaceChildren(...trackKeys.map((key, index) => {
    const card = document.createElement("article");
    card.className = "jukebox-track-card";
    const title = document.createElement("h3");
    title.textContent = t(key);
    const preview = document.createElement("button");
    preview.className = "small-button";
    preview.type = "button";
    preview.textContent = t("jukeboxPreview");
    preview.addEventListener("click", () => {
      stopJukeboxPreview();
      const audio = new Audio(BACKGROUND_MUSIC_TRACKS[index]);
      jukeboxPreviewAudio = audio;
      audio.volume = settings.musicMuted ? 0 : settings.musicVolume / 100;
      audio.addEventListener("loadedmetadata", () => {
        if (jukeboxPreviewAudio !== audio) return;
        audio.currentTime = Math.max(0, audio.duration / 2);
        const playback = audio.play();
        if (playback && typeof playback.catch === "function") {
          playback.catch((error) => showToast(`${t("musicPlaybackError")} ${error.message}`));
        }
        jukeboxPreviewTimeout = setTimeout(stopJukeboxPreview, JUKEBOX_PREVIEW_DURATION_MS);
      }, { once: true });
      audio.addEventListener("error", () => {
        if (jukeboxPreviewAudio !== audio) return;
        stopJukeboxPreview();
        showToast(`${t("musicPlaybackError")} ${t("musicUnsupported")}`);
      }, { once: true });
      audio.load();
    });
    const select = document.createElement("button");
    select.className = "small-button";
    select.type = "button";
    select.textContent = t(settings.musicTrack === String(index + 1)
      ? "jukeboxSelected"
      : "jukeboxSelect");
    select.disabled = settings.musicTrack === String(index + 1);
    select.addEventListener("click", () => {
      stopJukeboxPreview();
      settings.musicTrack = String(index + 1);
      backgroundMusicTrackIndex = index;
      backgroundMusic.loop = index === 3;
      backgroundMusic.src = BACKGROUND_MUSIC_TRACKS[index];
      backgroundMusic.load();
      saveSettings();
      renderMusicSettings();
      renderJukebox();
      if (!settings.musicMuted) void startBackgroundMusic();
    });
    card.append(title, preview, select);
    return card;
  }));
  const codeForm = document.createElement("form");
  codeForm.className = "jukebox-preview-code";
  codeForm.hidden = versionIsAtLeast(currentGameVersion(), RANKED_RELEASE_VERSION) ||
    (!hasClanPreviewAccess() && !hasAdminPanelAccess()) ||
    account.redeemedPromoCodes.includes("NEONCLA");
  const codeLabel = document.createElement("label");
  codeLabel.textContent = t("jukeboxPreviewCode");
  const codeHint = document.createElement("small");
  codeHint.textContent = t("jukeboxPreviewCodeHint");
  const codeInput = document.createElement("input");
  codeInput.type = "text";
  codeInput.autocomplete = "off";
  codeInput.maxLength = 40;
  codeInput.required = true;
  const codeButton = document.createElement("button");
  codeButton.className = "small-button";
  codeButton.type = "submit";
  codeButton.textContent = t("jukeboxPreviewCodeActivate");
  const codeStatus = document.createElement("p");
  codeStatus.className = "inline-status";
  codeStatus.setAttribute("role", "status");
  codeForm.append(codeLabel, codeHint, codeInput, codeButton, codeStatus);
  codeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!hasClanPreviewAccess() && !hasAdminPanelAccess()) {
      codeStatus.textContent = t("jukeboxPreviewCodeDenied");
      return;
    }
    if (codeInput.value.trim().toUpperCase() !== "NEONCLA") {
      codeStatus.textContent = t("promoCodeInvalid");
      return;
    }
    try {
      persistAccount({
        ...account,
        redeemedPromoCodes: [...new Set([...account.redeemedPromoCodes, "NEONCLA"])]
      });
      void flushCloudSync();
      renderMusicSettings();
      renderJukebox();
    } catch (error) {
      codeStatus.textContent = error.message;
    }
  });
  list.append(codeForm);
}

function hasAdminPanelAccess() {
  return Boolean((account?.adminMode || account?.admEnabled) && adminSessionToken);
}

function hasClanPreviewAccess() {
  return Boolean(account?.admEnabled && account?.cloudUid);
}

function hasPermanentAdminPanelAccess() {
  return Boolean(hasAdminPanelAccess() &&
    (account?.admEnabled || account?.adminRole === "permanent"));
}

function hasDevelopmentAccess() {
  return hasAdminPanelAccess();
}

function updateAdminPanelVisibility() {
  const canAccess = hasAdminPanelAccess();
  $("#admin-quick-button").hidden = !canAccess;
  $("#admin-player-actions").hidden = !canAccess || !activeAdminProfileUid;
  renderAdminDevTools();
}

function versionIsAtLeast(version, minimumVersion) {
  const currentParts = version.split(".").map(Number);
  const minimumParts = minimumVersion.split(".").map(Number);
  for (let index = 0; index < Math.max(currentParts.length, minimumParts.length); index += 1) {
    const currentPart = currentParts[index] || 0;
    const minimumPart = minimumParts[index] || 0;
    if (currentPart !== minimumPart) return currentPart > minimumPart;
  }
  return true;
}

function canAccessStartingSkillShortcut() {
  return versionIsAtLeast(currentGameVersion(), RANKED_RELEASE_VERSION) || hasDevelopmentAccess();
}

function isDevelopmentVersion() {
  return developmentModeActive && hasDevelopmentAccess();
}

function rankedFeaturesEnabled() {
  return isGuestAccount() ||
    currentGameVersion() === RANKED_RELEASE_VERSION ||
    account?.rankedModeUnlocked === true ||
    isDevelopmentVersion();
}

function isVersion12BannerAvailable() {
  return versionIsAtLeast(currentGameVersion(), GAME_VERSION_12) || isDevelopmentVersion();
}

function isVersion12ProfileFrame(frameId) {
  return VERSION_12_PROFILE_FRAME_IDS.has(frameId);
}

function clanFeaturesEnabled() {
  return isGuestAccount() ||
    versionIsAtLeast(currentGameVersion(), RANKED_RELEASE_VERSION) ||
    (hasClanPreviewAccess() && account?.redeemedPromoCodes?.includes("NEONCLA"));
}

function isGuestAccount(accountData = account) {
  return accountData?.guestMode === true && !accountData.cloudUid;
}

function getRankedConfig() {
  if (!rankedLeagueData) return null;
  return isDevelopmentVersion() && developmentSeasonStartAt
    ? { ...rankedLeagueData, season: { ...rankedLeagueData.season, startsAt: developmentSeasonStartAt } }
    : rankedLeagueData;
}

function setDevelopmentMode(enabled) {
  if (enabled && !hasDevelopmentAccess()) {
    showToast(t("devModeDenied"));
    return false;
  }
  if (enabled && !developmentModeActive) {
    developmentAccountSnapshot = structuredClone(account);
    developmentMissionSnapshot = structuredClone(missionState);
    developmentSeasonStartAt = Date.now();
  } else if (!enabled && developmentModeActive) {
    const snapshot = developmentAccountSnapshot;
    const missionSnapshot = developmentMissionSnapshot;
    developmentAccountSnapshot = null;
    developmentMissionSnapshot = null;
    developmentSeasonStartAt = 0;
    developmentModeActive = false;
    if (snapshot && snapshot.id === account?.id) updateAccount(snapshot, { ephemeral: true });
    if (missionSnapshot && missionOwnerId === account?.playerId) {
      missionState = missionSnapshot;
      renderMissions();
    }
  }
  developmentModeActive = enabled;
  if (!enabled) developmentSeasonStartAt = 0;
  document.body.classList.toggle("development-mode", enabled);
  const toggle = $("#dev-mode-toggle");
  if (toggle) toggle.textContent = t(enabled ? "devModeDisable" : "devModeEnable");
  if (enabled && rankedLeagueData && !rankedCatalogIntegrated) integrateRankedCatalog();
  renderOwnProfile();
  renderSkins();
  renderBadges();
  renderBattlePass();
  updateBattlePassVisibility();
  renderAdminDevTools();
  return true;
}

function renderAdminDevTools() {
  const tools = $("#admin-dev-tools");
  if (!tools) return;
  const canAccessDev = hasDevelopmentAccess();
  tools.hidden = !canAccessDev;
  const openAdminPanel = $("#adm-open-admin-panel");
  if (openAdminPanel) openAdminPanel.hidden = !canAccessDev;
  $("#starting-skill-shortcut").hidden = !canAccessStartingSkillShortcut();
  const toggle = $("#dev-mode-toggle");
  if (toggle) toggle.textContent = t(isDevelopmentVersion() ? "devModeDisable" : "devModeEnable");
  const exitButton = $("#dev-mode-exit");
  if (exitButton) exitButton.hidden = !isDevelopmentVersion();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 3600);
}

function updateBackgroundMusic() {
  if (!musicGain || !musicFilter || !audioContext) return;
  const volume = settings.musicMuted ? 0 : settings.musicVolume / 100;
  musicGain.gain.setTargetAtTime(volume, audioContext.currentTime, 0.04);
  musicFilter.frequency.setTargetAtTime(musicInGame ? 22000 : 850, audioContext.currentTime, 0.08);
}

function renderMusicSettings() {
  const loopTrack = $("#music-track option[value=\"4\"]");
  const loopAvailable = versionIsAtLeast(currentGameVersion(), RANKED_RELEASE_VERSION) ||
    (hasClanPreviewAccess() && account.redeemedPromoCodes.includes("NEONCLA"));
  loopTrack.hidden = !loopAvailable;
  loopTrack.disabled = !loopAvailable;
  if (!loopAvailable && settings.musicTrack === "4") {
    settings.musicTrack = "all";
    backgroundMusicTrackIndex = 0;
  }
  $("#music-volume").value = String(settings.musicVolume);
  $("#music-track").value = settings.musicTrack;
  $("#music-mute").setAttribute("aria-pressed", String(settings.musicMuted));
  $("#music-mute").setAttribute("aria-label", t(settings.musicMuted ? "unmuteMusic" : "muteMusic"));
  $("#music-mute").classList.toggle("is-muted", settings.musicMuted);
  updateBackgroundMusic();
}

function setMusicScene(name) {
  musicInGame = name === "game";
  updateBackgroundMusic();
}

function initializeBackgroundMusic() {
  if (musicSource) return;
  const AudioContextType = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextType) throw new Error(t("musicUnsupported"));
  audioContext ||= new AudioContextType();
  musicSource = audioContext.createMediaElementSource(backgroundMusic);
  musicFilter = audioContext.createBiquadFilter();
  musicFilter.type = "lowpass";
  musicGain = audioContext.createGain();
  musicSource.connect(musicFilter);
  musicFilter.connect(musicGain);
  musicGain.connect(audioContext.destination);
}

async function startBackgroundMusic() {
  if (settings.musicMuted) return;
  try {
    initializeBackgroundMusic();
    updateBackgroundMusic();
    const playback = backgroundMusic.play();
    if (audioContext.state === "suspended") await audioContext.resume();
    await playback;
  } catch (error) {
    showToast(`${t("musicPlaybackError")} ${error.message}`);
  }
}

function unlockBackgroundMusic() {
  if (!settings.musicMuted) void startBackgroundMusic();
}

function playSound(effect) {
  if (!settings.soundEffects) return;
  const AudioContextType = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextType) {
    if (!audioUnavailableNotified) {
      showToast("Este navegador não oferece suporte a áudio.");
      audioUnavailableNotified = true;
    }
    return;
  }
  audioContext ||= new AudioContextType();
  if (audioContext.state === "suspended") void audioContext.resume();
  const patterns = {
    button: [520],
    menu: [440, 660],
    shoot: [740],
    hit: [180, 130],
    reward: [660, 880, 1100],
    tick: [380],
    success: [660, 880]
  };
  const frequencies = patterns[effect];
  if (!frequencies) throw new Error(`Efeito sonoro desconhecido: ${effect}.`);
  frequencies.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const startedAt = audioContext.currentTime + index * 0.075;
    oscillator.type = effect === "hit" ? "triangle" : "sine";
    oscillator.frequency.setValueAtTime(frequency, startedAt);
    gain.gain.setValueAtTime(0.0001, startedAt);
    gain.gain.exponentialRampToValueAtTime(effect === "shoot" ? 0.018 : 0.04, startedAt + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startedAt + 0.11);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(startedAt);
    oscillator.stop(startedAt + 0.12);
  });
}

function loadStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    showToast(`Não foi possível ler os dados salvos: ${error.message}`);
    return fallback;
  }
}

function saveStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    showToast(`Não foi possível salvar os dados: ${error.message}`);
  }
}

function loadSettings() {
  const saved = loadStored(STORAGE_KEYS.settings, {});
  if (saved && qualityLevels.includes(saved.quality)) settings.quality = saved.quality;
  if (saved && Object.hasOwn(translations, saved.language)) settings.language = saved.language;
  if (saved && typeof saved.missionPopups === "boolean") settings.missionPopups = saved.missionPopups;
  if (saved && typeof saved.soundEffects === "boolean") settings.soundEffects = saved.soundEffects;
  if (saved && typeof saved.musicMuted === "boolean") settings.musicMuted = saved.musicMuted;
  if (saved && Number.isFinite(saved.musicVolume)) {
    settings.musicVolume = Math.max(0, Math.min(100, saved.musicVolume));
  }
  if (saved && ["all", "1", "2", "3"].includes(saved.musicTrack)) settings.musicTrack = saved.musicTrack;
  if (saved && ["off", "smooth"].includes(saved.scoreAnimation)) settings.scoreAnimation = saved.scoreAnimation;
  if (saved && typeof saved.goldShieldRotates === "boolean") settings.goldShieldRotates = saved.goldShieldRotates;
  if (saved && ["windowed", "fullscreen"].includes(saved.canvasMode)) settings.canvasMode = saved.canvasMode;
  language = settings.language;
  document.body.dataset.quality = settings.quality;
  document.documentElement.lang = language;
  $("#language-select").value = language;
  $("#canvas-mode").value = settings.canvasMode;
  $("#mission-popups").checked = settings.missionPopups;
  $("#sound-effects").checked = settings.soundEffects;
  renderMusicSettings();
  $$("[data-quality]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.quality === settings.quality)));
  $$("[data-score-animation]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.scoreAnimation === settings.scoreAnimation)));
  const selectedTrack = ["1", "2", "3"].includes(settings.musicTrack)
    ? Number(settings.musicTrack) - 1
    : settings.musicTrack === "4" ? 3 : 0;
  backgroundMusicTrackIndex = selectedTrack;
  backgroundMusic.loop = selectedTrack === 3;
  backgroundMusic.src = BACKGROUND_MUSIC_TRACKS[selectedTrack];
  applyTranslations();
}

function applyTranslations() {
  $$("[data-i18n]").forEach((element) => { element.textContent = t(element.dataset.i18n); });
  $$("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
  });
  $$("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
    element.title = t(element.dataset.i18nAriaLabel);
  });
  document.documentElement.lang = language;
  $("#language-select").value = language;
  renderMusicSettings();
  renderMissions();
  renderSkins();
  renderStore();
  renderVault();
  renderEvents();
  renderBadges();
  renderLoginEvent();
  renderBattlePass();
  updateBattlePassVisibility();
  renderDiamondPackages();
  renderInbox();
  renderUpgrades();
  renderOwnProfile();
  if (game.overlayMode === "paused") renderPauseMissions();
  if (game.overlayMode) showGameOverlay(game.overlayMode);
  if (game.trainingMode) {
    $("#training-hit-counter").textContent = t("trainingHits").replace("{count}", String(game.trainingHits));
  }
  if ($("#tutorial-dialog").open) renderTutorialStep();
  if (!$("#screen-starting-skills").hidden) renderStartingSkills();
  if (!$("#screen-leaderboard").hidden) void loadLeaderboard(activeLeaderboardScope);
  if (!$("#screen-clans").hidden) renderClans();
}

function saveSettings() {
  saveStored(STORAGE_KEYS.settings, settings);
}

function updateWallet() {
  const formattedCoins = account?.admEnabled ? "∞" : coins.toLocaleString(language);
  const formattedDiamonds = account?.admEnabled ? "∞" : diamonds.toLocaleString(language);
  $("#coin-value").textContent = formattedCoins;
  $("#home-coin-value").textContent = formattedCoins;
  $("#store-coin-value").textContent = formattedCoins;
  $("#diamond-value").textContent = formattedDiamonds;
  $("#home-diamond-value").textContent = formattedDiamonds;
  $("#store-diamond-value").textContent = formattedDiamonds;
  $("#diamond-screen-value").textContent = formattedDiamonds;
  const vaultCount = vaultItemCount();
  $("#home-vault-count").textContent = vaultCount > 99 ? "99+" : String(vaultCount);
  $("#home-vault-count").hidden = vaultCount === 0;
}

function formatCurrencyBalance(amount) {
  return account?.admEnabled ? "∞" : amount.toLocaleString(language);
}

function formatMoneyVoid(amountCents) {
  return (amountCents / 100).toLocaleString(language, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function requestGameFullscreen() {
  if (settings.canvasMode !== "fullscreen" || window.matchMedia("(max-width: 650px)").matches) {
    if (document.fullscreenElement) return document.exitFullscreen();
    return Promise.resolve();
  }
  const gameScreen = $("#screen-game");
  if (!gameScreen.requestFullscreen) return Promise.reject(new Error("Fullscreen API indisponível."));
  if (document.fullscreenElement === gameScreen) return Promise.resolve();
  return gameScreen.requestFullscreen();
}

function readAccounts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.accounts);
    if (raw === null) return [];
    const accounts = JSON.parse(raw);
    if (!Array.isArray(accounts)) throw new Error("Formato de contas inválido.");
    return accounts;
  } catch (error) {
    throw new Error(`${t("localStorageUnavailable")} ${error.message}`);
  }
}

function writeAccounts(accounts) {
  try {
    localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accounts));
  } catch (error) {
    throw new Error(`${t("localStorageUnavailable")} ${error.message}`);
  }
}

function applyLocalMigrationDeadline() {
  const now = Date.now();
  const activeId = localStorage.getItem(STORAGE_KEYS.activeAccount);
  let updated = false;
  let activeExpired = false;
  let expiredCount = 0;
  const accounts = readAccounts().filter((entry) => {
    if (entry.guestMode === true && !entry.cloudUid) return true;
    if (entry.adminMode && !entry.cloudUid) {
      updated = true;
      return false;
    }
    if (entry.cloudUid || !entry.id) return true;
    const deadline = Number.isSafeInteger(entry.migrationDeadlineAt) && entry.migrationDeadlineAt > 0
      ? entry.migrationDeadlineAt
      : now + LOCAL_MIGRATION_GRACE_MS;
    if (deadline !== entry.migrationDeadlineAt) {
      entry.migrationDeadlineAt = deadline;
      updated = true;
    }
    if (deadline > now) return true;
    updated = true;
    expiredCount += 1;
    activeExpired ||= entry.id === activeId;
    try {
      if (entry.playerId) localStorage.removeItem(`${STORAGE_KEYS.missions}.${entry.playerId}`);
    } catch (error) {
      throw new Error(`${t("localStorageUnavailable")} ${error.message}`);
    }
    return false;
  });
  if (updated) writeAccounts(accounts);
  if (activeExpired) {
    localStorage.removeItem(STORAGE_KEYS.activeAccount);
    try {
      localStorage.removeItem(STORAGE_KEYS.missions);
    } catch (error) {
      throw new Error(`${t("localStorageUnavailable")} ${error.message}`);
    }
  }
  return { accounts, activeExpired, expiredCount };
}

function saveCloudSession(session) {
  cloudSession = {
    uid: session.profile.uid,
    idToken: session.idToken,
    refreshToken: session.refreshToken,
    expiresAt: Date.now() + Number(session.expiresIn) * 1000
  };
  try {
    const accounts = readAccounts();
    const index = accounts.findIndex((entry) => entry.cloudUid === cloudSession.uid);
    if (index >= 0) {
      accounts[index] = {
        ...accounts[index],
        cloudRefreshToken: cloudSession.refreshToken,
        cloudIdToken: cloudSession.idToken,
        cloudSessionExpiresAt: cloudSession.expiresAt
      };
      writeAccounts(accounts);
    }
  } catch (error) {
    showToast(error.message);
  }
  try {
    localStorage.setItem(STORAGE_KEYS.cloudSession, JSON.stringify(cloudSession));
  } catch (error) {
    cloudSession = null;
    throw new Error(`${t("localStorageUnavailable")} ${error.message}`);
  }
}

function clearCloudSession() {
  cloudSession = null;
  try {
    localStorage.removeItem(STORAGE_KEYS.cloudSession);
  } catch (error) {
    throw new Error(`${t("localStorageUnavailable")} ${error.message}`);
  }
}

async function refreshCloudSession() {
  if (!cloudSession?.refreshToken) throw new Error(t("cloudApiUnavailable"));
  if (!API_BASE_URL) throw new Error(t("cloudApiUnavailable"));
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ refreshToken: cloudSession.refreshToken })
    });
  } catch (error) {
    throw new Error(`${t("cloudApiUnavailable")} ${error.message}`);
  }
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    if ([400, 401, 403].includes(response.status)) clearCloudSession();
    const error = new Error(payload.error || t("cloudApiUnavailable"));
    error.status = response.status;
    throw error;
  }
  saveCloudSession(payload);
  return payload;
}

async function cloudRequest(path, options = {}) {
  if (!API_BASE_URL) throw new Error(t("cloudApiUnavailable"));
  const method = options.method || "GET";
  if (isDevelopmentVersion() && !["GET", "HEAD"].includes(method)) {
    throw new Error("Alterações na conta online estão desativadas durante a versão DEV.");
  }
  if (options.auth !== false && cloudSession &&
    (!cloudSession.idToken || cloudSession.expiresAt <= Date.now() + 30_000)) {
    await refreshCloudSession();
  }
  const headers = { "content-type": "application/json", ...options.headers };
  if (options.auth !== false) {
    if (!cloudSession?.idToken) throw new Error(t("cloudApiUnavailable"));
    headers.authorization = `Bearer ${cloudSession.idToken}`;
  }
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      ...(options.body === undefined ? {} : { body: JSON.stringify(options.body) })
    });
  } catch (error) {
    throw new Error(`${t("cloudApiUnavailable")} ${error.message}`);
  }
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.error || t("cloudApiUnavailable"));
    error.status = response.status;
    throw error;
  }
  return payload;
}

async function refreshAdminGiftInbox() {
  const owner = account;
  if (!owner?.cloudUid || cloudSession?.uid !== owner.cloudUid) return;
  try {
    const response = await cloudRequest("/api/me");
    if (account?.cloudUid !== owner.cloudUid) return;
    const isGiftReward = (reward) => ["admin", "friend-gift"].includes(reward?.source);
    const serverGifts = Array.isArray(response.state?.inbox?.rewards)
      ? response.state.inbox.rewards.filter(isGiftReward)
      : [];
    const mergedById = new Map(serverGifts.map((reward) => [reward.id, reward]));
    for (const gift of account.inbox.rewards.filter(isGiftReward)) {
      const serverGift = mergedById.get(gift.id);
      if (!serverGift || (gift.claimed && !serverGift.claimed)) mergedById.set(gift.id, gift);
    }
    const rewards = trimInboxRewards([
      ...account.inbox.rewards.filter((reward) => !isGiftReward(reward)),
      ...mergedById.values()
    ]);
    if (JSON.stringify(rewards) !== JSON.stringify(account.inbox.rewards)) {
      updateAccount({ ...account, inbox: { ...account.inbox, rewards } });
    }
    adminGiftSyncErrorShown = false;
  } catch (error) {
    if (error.status === 401 || error.status === 403) {
      writeAccounts(readAccounts().filter((entry) => entry.id !== owner.id));
      localStorage.removeItem(STORAGE_KEYS.activeAccount);
      clearCloudSession();
      requireAuthentication();
      $("#auth-status").textContent = error.message;
    } else if (!adminGiftSyncErrorShown) {
      adminGiftSyncErrorShown = true;
      showToast(error.message);
    }
  }
}

function saveAdminSession(token) {
  adminSessionToken = token;
  try {
    sessionStorage.setItem(STORAGE_KEYS.adminSession, token);
  } catch (error) {
    adminSessionToken = null;
    throw new Error(`${t("localStorageUnavailable")} ${error.message}`);
  }
  updateAdminPanelVisibility();
}

function clearAdminSession() {
  if (developmentModeActive) setDevelopmentMode(false);
  adminSessionToken = null;
  updateAdminPanelVisibility();
  try {
    sessionStorage.removeItem(STORAGE_KEYS.adminSession);
  } catch (error) {
    throw new Error(`${t("localStorageUnavailable")} ${error.message}`);
  }
}

async function adminRequest(path, options = {}) {
  if (!adminSessionToken) throw new Error(t("cloudApiUnavailable"));
  if (!API_BASE_URL) throw new Error(t("cloudApiUnavailable"));
  const method = options.method || "GET";
  if (isDevelopmentVersion() && method !== "GET" && path !== "/api/admin/session") {
    throw new Error("Ações administrativas que alteram contas estão desativadas durante a versão DEV.");
  }
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        "content-type": "application/json",
        "x-admin-session": adminSessionToken,
        ...options.headers
      },
      ...(options.body === undefined ? {} : { body: JSON.stringify(options.body) })
    });
  } catch (error) {
    throw new Error(`${t("cloudApiUnavailable")} ${error.message}`);
  }
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.error || t("cloudApiUnavailable"));
    error.status = response.status;
    if (response.status === 401) {
      clearAdminSession();
      $("#admin-quick-button").hidden = true;
      $("#admin-player-actions").hidden = true;
    }
    throw error;
  }
  return payload;
}

async function refreshAdminSession() {
  let session;
  try {
    session = await adminRequest("/api/admin/session", { method: "POST" });
  } catch (error) {
    if (error.status !== 401 || !cloudSession?.idToken) throw error;
    session = await cloudRequest("/api/admin/login", { method: "POST", body: {} });
    saveAdminSession(session.token);
  }
  if (session.role && account?.cloudUid && !account.admEnabled) {
    updateAccount({ ...account, adminRole: session.role, adminMode: true });
  }
  updateAdminPanelVisibility();
}

async function startAdminSession(expectedUid = account?.cloudUid) {
  if (!expectedUid || cloudSession?.uid !== expectedUid) {
    throw new Error("A sessão Firebase não corresponde à conta ADM.");
  }
  const session = await cloudRequest("/api/admin/login", { method: "POST", body: {} });
  saveAdminSession(session.token);
  if (account?.cloudUid === expectedUid && session.role && !account.admEnabled) {
    updateAccount({ ...account, adminRole: session.role, adminMode: true });
  }
  updateAdminPanelVisibility();
  return session;
}

async function endAdminSession() {
  if (!adminSessionToken) return;
  try {
    await fetch(`${API_BASE_URL}/api/admin/logout`, {
      method: "POST",
      headers: { "x-admin-session": adminSessionToken }
    });
  } finally {
    clearAdminSession();
  }
}

function cacheCloudAccount(nextAccount) {
  const accounts = readAccounts();
  const filtered = accounts.filter((entry) => entry.id !== nextAccount.id);
  writeAccounts([...filtered, nextAccount]);
}

function normalizeCloudAccount(session, email, passwordSalt, passwordHash) {
  const serverState = session.state && typeof session.state === "object" ? session.state : {};
  const profile = session.profile;
  let normalized = normalizeAccount({
    ...serverState,
    id: profile.uid,
    cloudUid: profile.uid,
    creatorOfficial: profile.creatorOfficial === true,
    adminRole: ["provisional", "permanent"].includes(profile.adminRole) ? profile.adminRole : null,
    adminMode: ["provisional", "permanent"].includes(profile.adminRole),
    admEnabled: profile.admEnabled === true,
    usernameChangedAt: Number.isSafeInteger(profile.usernameChangedAt) ? profile.usernameChangedAt : 0,
    username: profile.username,
    normalizedName: profile.username.toLocaleLowerCase("pt-BR"),
    playerId: `NV-${profile.uid.slice(0, 8).toUpperCase()}`,
    email,
    passwordSalt,
    passwordHash,
    cloudRefreshToken: session.refreshToken || serverState.cloudRefreshToken,
    cloudIdToken: session.idToken || serverState.cloudIdToken,
    cloudSessionExpiresAt: Number(session.expiresIn)
      ? Date.now() + Number(session.expiresIn) * 1000
      : serverState.cloudSessionExpiresAt,
    createdAt: serverState.createdAt || profile.createdAt || Date.now(),
    bestScore: Math.max(Number(serverState.bestScore) || 0, Number(profile.bestScore) || 0),
    badges: { ...(profile.badges || {}), ...(serverState.badges || {}) },
    equippedBadges: profile.equippedBadges || serverState.equippedBadges || []
  });
  if (normalized.battlePass.premium && battlePassData?.levels?.length) {
    normalized = grantBattlePassRewardsThrough(normalized, "premium", normalized.battlePass.level);
  }
  return normalized;
}

function mergeCloudFriendGiftState(localAccount, serverState) {
  if (!serverState || typeof serverState !== "object") return localAccount;
  const serverGiftCount = Number.isSafeInteger(serverState.friendPassGiftCount)
    ? serverState.friendPassGiftCount
    : 0;
  const localGiftCount = localAccount.friendPassGiftCount || 0;
  let merged = { ...localAccount };
  if (serverGiftCount > localGiftCount) {
    merged.friendPassGiftCount = serverGiftCount;
    if (Number.isSafeInteger(serverState.diamonds) && serverState.diamonds >= 0) {
      merged.diamonds = serverState.diamonds;
    }
  }
  const serverResourceGiftCount = Number.isSafeInteger(serverState.friendResourceGiftCount)
    ? serverState.friendResourceGiftCount
    : 0;
  if (serverResourceGiftCount > (localAccount.friendResourceGiftCount || 0)) {
    merged.friendResourceGiftCount = serverResourceGiftCount;
    for (const [currency, counter] of [
      ["coins", "friendGiftCoinsSpent"],
      ["diamonds", "friendGiftDiamondsSpent"]
    ]) {
      const serverSpent = Number.isSafeInteger(serverState[counter]) ? serverState[counter] : 0;
      const localSpent = Number.isSafeInteger(localAccount[counter]) ? localAccount[counter] : 0;
      const pendingSpend = Math.max(0, serverSpent - localSpent);
      if (pendingSpend) merged[currency] = Math.max(0, merged[currency] - pendingSpend);
      merged[counter] = Math.max(serverSpent, localSpent);
    }
  }
  if (serverState.battlePass?.premium === true && !merged.battlePass.premium) {
    merged = grantBattlePassRewardsThrough({
      ...merged,
      battlePass: { ...merged.battlePass, premium: true }
    }, "premium", merged.battlePass.level);
  }
  const serverGiftMessages = Array.isArray(serverState.inbox?.messages)
    ? serverState.inbox.messages.filter((message) => message?.source === "friend-pass-gift")
    : [];
  if (serverGiftMessages.length) {
    const messages = new Map(merged.inbox.messages.map((message) => [message.id, message]));
    for (const message of serverGiftMessages) {
      const current = messages.get(message.id);
      messages.set(message.id, current?.read ? current : message);
    }
    merged.inbox = { ...merged.inbox, messages: [...messages.values()].slice(-100) };
  }
  const serverGiftRewards = Array.isArray(serverState.inbox?.rewards)
    ? serverState.inbox.rewards.filter((reward) =>
      ["admin", "friend-gift", "neon-store"].includes(reward?.source))
    : [];
  if (serverGiftRewards.length) {
    const rewards = new Map(merged.inbox.rewards.map((reward) => [reward.id, reward]));
    for (const reward of serverGiftRewards) {
      const local = rewards.get(reward.id);
      rewards.set(reward.id, local?.claimed && !reward.claimed ? local : reward);
    }
    merged.inbox = {
      ...merged.inbox,
      rewards: trimInboxRewards([
        ...merged.inbox.rewards.filter((reward) =>
          !["admin", "friend-gift", "neon-store"].includes(reward.source)),
        ...rewards.values()
      ])
    };
  }
  return merged;
}

function scheduleCloudSync() {
  if (isDevelopmentVersion()) return;
  if (!account?.cloudUid || cloudSession?.uid !== account.cloudUid) return;
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(() => { void flushCloudSync(); }, 500);
}

async function flushCloudSync() {
  if (!account?.cloudUid || cloudSession?.uid !== account.cloudUid) return;
  if (cloudSyncInProgress) {
    cloudSyncPending = true;
    return;
  }
  cloudSyncInProgress = true;
  try {
    do {
      cloudSyncPending = false;
      const state = { ...account };
      delete state.email;
      delete state.passwordSalt;
      delete state.passwordHash;
      delete state.cloudUid;
      delete state.id;
      delete state.playerId;
      state.missionState = missionState;
      const response = await cloudRequest("/api/me", { method: "PUT", body: { state } });
      if (account?.cloudUid === cloudSession?.uid && response.state) {
        const merged = mergeCloudFriendGiftState(account, response.state);
        if (JSON.stringify(merged) !== JSON.stringify(account)) updateAccount(merged);
      }
    } while (cloudSyncPending);
  } catch (error) {
    showToast(error.message);
  } finally {
    cloudSyncInProgress = false;
    if (cloudSyncPending) scheduleCloudSync();
  }
}

function randomHex(byteCount) {
  if (!crypto?.getRandomValues) throw new Error(t("cryptoUnavailable"));
  return Array.from(crypto.getRandomValues(new Uint8Array(byteCount)), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}

async function hashPassword(password, salt) {
  if (!crypto?.subtle) throw new Error(t("cryptoUnavailable"));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt: new Uint8Array(salt.match(/.{2}/g).map((byte) => Number.parseInt(byte, 16))),
    iterations: 120000,
    hash: "SHA-256"
  }, key, 256);
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function bytesToBase64(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function base64ToBytes(value) {
  if (typeof value !== "string" || !/^[\da-z+/]+={0,2}$/i.test(value)) throw new Error(t("backupInvalid"));
  const binary = atob(value);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function deriveBackupKey(password, salt) {
  if (!crypto?.subtle) throw new Error(t("cryptoUnavailable"));
  const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({
    name: "PBKDF2",
    salt,
    iterations: BACKUP_ITERATIONS,
    hash: "SHA-256"
  }, material, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

function newUpgradePrices() {
  return { damage: 100, hull: 100, shield: 100 };
}

function trimInboxRewards(rewards) {
  const claimed = rewards.filter((reward) => reward.claimed).slice(-100);
  const pending = rewards.filter((reward) => !reward.claimed);
  return [...claimed, ...pending].sort((first, second) => first.createdAt - second.createdAt);
}

const VAULT_ITEM_TYPES = new Set([
  "luck-drop", "luck-day-drop", "mission-drop", "pass-drop", "weekly-drop", "special-box", "welcome-pack"
]);
const VAULT_RARITIES = new Set(["common", "uncommon", "rare", "epic", "legendary"]);

function normalizeVaultItems(savedItems) {
  if (!Array.isArray(savedItems)) return [];
  const seenIds = new Set();
  return savedItems.filter((item) => {
    if (!item || !VAULT_ITEM_TYPES.has(item.type) || typeof item.id !== "string" ||
      item.id.length > 80 || seenIds.has(item.id) ||
      !Number.isSafeInteger(item.quantity) || item.quantity <= 0 ||
      !Number.isSafeInteger(item.acquiredAt) || item.acquiredAt <= 0) return false;
    seenIds.add(item.id);
    return true;
  })
    .map((item) => ({
      id: item.id,
      type: item.type,
      quantity: item.quantity,
      acquiredAt: item.acquiredAt,
      ...(item.type === "weekly-drop" && Number.isSafeInteger(item.weekNumber) && item.weekNumber > 0
        ? { weekNumber: item.weekNumber }
        : {}),
      ...(item.type === "weekly-drop" && VAULT_RARITIES.has(item.rarity)
        ? { rarity: item.rarity }
        : {})
    }));
}

function normalizeLoginEventProgress(savedProgress, maxRewards = storeData?.neonLoginEvent?.maxRewards || 15) {
  const savedDays = new Set(Array.isArray(savedProgress?.claimedDays)
    ? savedProgress.claimedDays.filter((day) => Number.isSafeInteger(day) && day >= 1 && day <= maxRewards)
    : []);
  const claimedDays = [];
  for (let day = 1; day <= maxRewards && savedDays.has(day); day += 1) claimedDays.push(day);
  const lastClaimDate = typeof savedProgress?.lastClaimDate === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(savedProgress.lastClaimDate)
    ? savedProgress.lastClaimDate
    : "";
  return { claimedDays, lastClaimDate };
}

function loginEventProgressField(event) {
  return event?.id === "neon-solar-2027"
    ? "neonSolarLoginEventProgress"
    : "neonLoginEventProgress";
}

function currentGameVersion(now = Date.now()) {
  return now >= GAME_VERSION_12_RELEASE_AT ? GAME_VERSION_12 : GAME_VERSION_AFTER_PATCH;
}

function addVaultItem(nextAccount, type, quantity = 1, details = {}) {
  if (!VAULT_ITEM_TYPES.has(type) || !Number.isSafeInteger(quantity) || quantity <= 0) {
    throw new Error("Não foi possível guardar este item no Cofre.");
  }
  const vaultItems = normalizeVaultItems(nextAccount.vaultItems);
  const itemDetails = type === "weekly-drop"
    ? {
      weekNumber: Number.isSafeInteger(details.weekNumber) && details.weekNumber > 0 ? details.weekNumber : 1,
      rarity: VAULT_RARITIES.has(details.rarity) ? details.rarity : "common"
    }
    : {};
  const existing = vaultItems.find((item) => item.type === type &&
    item.weekNumber === itemDetails.weekNumber && item.rarity === itemDetails.rarity);
  if (existing) {
    if (!Number.isSafeInteger(existing.quantity + quantity)) throw new Error(t("rewardBalanceError"));
    existing.quantity += quantity;
    return { account: { ...nextAccount, vaultItems }, item: existing };
  }
  const item = {
    id: randomHex(8),
    type,
    quantity,
    acquiredAt: Date.now(),
    ...itemDetails
  };
  vaultItems.push(item);
  return { account: { ...nextAccount, vaultItems }, item };
}

function vaultItemCount(type, items = account?.vaultItems) {
  return normalizeVaultItems(items)
    .filter((item) => !type || item.type === type)
    .reduce((sum, item) => Math.min(Number.MAX_SAFE_INTEGER, sum + item.quantity), 0);
}

function findAddedVaultItem(previousItems, nextItems) {
  return findAddedVaultItems(previousItems, nextItems)[0];
}

function findAddedVaultItems(previousItems, nextItems) {
  const previous = new Map(normalizeVaultItems(previousItems).map((item) => [item.id, item.quantity]));
  return normalizeVaultItems(nextItems)
    .map((item) => ({ item, added: item.quantity - (previous.get(item.id) || 0) }))
    .filter((entry) => entry.added > 0);
}

function updatePatchAnnouncement(messages, now = Date.now()) {
  const solarReleased = now >= GAME_VERSION_12_RELEASE_AT;
  const released = now >= GAME_PATCH_RELEASE_AT;
  const titleKey = solarReleased
    ? "patchMessage12ReleasedTitle"
    : released ? "patchMessageReleasedTitle" : "patchMessageUpcomingTitle";
  const bodyKey = solarReleased
    ? "patchMessage12ReleasedBody"
    : released ? "patchMessageReleasedBody" : "patchMessageUpcomingBody";
  const announcements = [{
    id: solarReleased ? "neon-solar-update-1-2" : "christmas-update-1-1",
    title: {
      "pt-BR": translations["pt-BR"][titleKey],
      en: translations.en[titleKey]
    },
    body: {
      "pt-BR": translations["pt-BR"][bodyKey],
      en: translations.en[bodyKey]
    }
  }];
  if (released) {
    announcements.push({
      id: "diamond-token-update-1-1-7",
      title: {
        "pt-BR": translations["pt-BR"].diamondTokenMessageTitle,
        en: translations.en.diamondTokenMessageTitle
      },
      body: {
        "pt-BR": translations["pt-BR"].diamondTokenMessageBody,
        en: translations.en.diamondTokenMessageBody
      }
    });
  }
  let updated = messages;
  for (const announcement of announcements) {
    const index = updated.findIndex((message) => message.id === announcement.id);
    if (index < 0) {
      updated = [...updated, { ...announcement, createdAt: now, read: false }].slice(-100);
      continue;
    }
    const current = updated[index];
    if (JSON.stringify(current.title) === JSON.stringify(announcement.title) &&
      JSON.stringify(current.body) === JSON.stringify(announcement.body)) continue;
    const next = updated.slice();
    next[index] = { ...current, ...announcement };
    updated = next;
  }
  return updated;
}

function maybeShowReleaseNotes() {
  const dialog = $("#release-notes-dialog");
  if (!account || Date.now() < GAME_PATCH_RELEASE_AT || isScheduledUpdateActive() ||
    account.releaseNotesSeenVersion === currentGameVersion() || dialog.open) return;
  dialog.showModal();
}

function updateReleaseUi() {
  const released = Date.now() >= GAME_PATCH_RELEASE_AT;
  const gameVersion = currentGameVersion();
  const version = $("#game-version");
  const notesButton = $("#release-notes-quick-button");
  if (version) version.textContent = released ? gameVersion : GAME_VERSION_BEFORE_PATCH;
  const notesKicker = $("#release-notes-kicker");
  if (notesKicker) notesKicker.textContent = t(
    gameVersion === GAME_VERSION_12 ? "releaseNotesKicker12" : "releaseNotesKicker1176"
  );
  $$("[data-release-12]").forEach((item) => {
    item.hidden = gameVersion !== GAME_VERSION_12;
  });
  if (notesButton) notesButton.hidden = !released || isScheduledUpdateActive();
  if (!account) return;
  const messages = updatePatchAnnouncement(account.inbox.messages);
  if (messages !== account.inbox.messages) {
    try {
      persistAccount({ ...account, inbox: { ...account.inbox, messages } });
      if (!$("#screen-inbox").hidden) renderInbox();
    } catch (error) {
      showToast(error.message);
    }
  }
  maybeShowReleaseNotes();
}

function boundedInteger(value, maximum) {
  return Number.isSafeInteger(value) && value >= 0 ? Math.min(value, maximum) : 0;
}

function normalizeFavoriteSkins(value, catalog = skinData?.categories) {
  const saved = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  return Object.fromEntries(skinCategories.map((category) => {
    const categorySkins = catalog?.[category];
    const validIds = Array.isArray(categorySkins) ? new Set(categorySkins.map((skin) => skin.id)) : null;
    const favorites = Array.isArray(saved[category]) ? saved[category] : [];
    return [category, [...new Set(favorites.filter((id) =>
      typeof id === "string" && /^[a-z0-9_-]{1,80}$/i.test(id) && (!validIds || validIds.has(id))
    ))].slice(0, 12)];
  }));
}

function normalizeAccount(nextAccount) {
  const savedUpgrades = nextAccount.upgrades && typeof nextAccount.upgrades === "object" ? nextAccount.upgrades : {};
  const upgrades = Object.fromEntries(["damage", "hull", "shield"].map((type) => [
    type,
    Number.isInteger(savedUpgrades[type]) ? clamp(savedUpgrades[type], 1, MAX_UPGRADE_LEVEL) : 1
  ]));
  const savedPrices = nextAccount.nextUpgradePrices && typeof nextAccount.nextUpgradePrices === "object"
    ? nextAccount.nextUpgradePrices
    : {};
  const nextUpgradePrices = Object.fromEntries(["damage", "hull", "shield"].map((type) => {
    const validPrice = Number.isSafeInteger(savedPrices[type]) && savedPrices[type] >= 100;
    return [type, upgrades[type] >= MAX_UPGRADE_LEVEL ? null : validPrice ? savedPrices[type] : 100];
  }));
  const savedInbox = nextAccount.inbox && typeof nextAccount.inbox === "object" ? nextAccount.inbox : {};
  const savedMessages = Array.isArray(savedInbox.messages) ? savedInbox.messages
    .filter((message) => message && typeof message.id === "string" &&
      typeof message.title === "object" && typeof message.body === "object" &&
      Number.isSafeInteger(message.createdAt) && Number.isFinite(new Date(message.createdAt).getTime()))
    .map((message) => ({ ...message, read: message.read === true }))
    .slice(-100) : [];
  const messages = updatePatchAnnouncement(savedMessages);
  const rewards = Array.isArray(savedInbox.rewards) ? savedInbox.rewards
    .filter((reward) => reward && typeof reward.id === "string" &&
      ["coins", "diamonds", "skin"].includes(reward.type) &&
      Number.isSafeInteger(reward.createdAt) && Number.isFinite(new Date(reward.createdAt).getTime()) &&
      (reward.type === "skin"
        ? typeof reward.skinId === "string" && Number.isSafeInteger(reward.fallbackCoins)
        : Number.isSafeInteger(reward.amount) && reward.amount >= 0))
    .map((reward) => ({ ...reward, claimed: reward.claimed === true })) : [];
  const redeemedPromoCodes = Array.isArray(nextAccount.redeemedPromoCodes)
    ? [...new Set(nextAccount.redeemedPromoCodes
      .filter((code) => typeof code === "string")
      .map((code) => code.toUpperCase()))]
    : [];
  const rankedLeague = NeonLeague.normalizeProgress(nextAccount.rankedLeague, 3400);
  const savedRankedWeeklyMissions = nextAccount.rankedWeeklyMissions &&
    typeof nextAccount.rankedWeeklyMissions === "object"
    ? nextAccount.rankedWeeklyMissions
    : {};
  const rankedWeeklyMissions = {
    weekId: /^\d{4}-\d{2}-\d{2}$/.test(savedRankedWeeklyMissions.weekId)
      ? savedRankedWeeklyMissions.weekId
      : "",
    matches: boundedInteger(savedRankedWeeklyMissions.matches, 1000),
    score: boundedInteger(savedRankedWeeklyMissions.score, MAX_GAME_SCORE),
    rewardedIds: Array.isArray(savedRankedWeeklyMissions.rewardedIds)
      ? [...new Set(savedRankedWeeklyMissions.rewardedIds.filter((id) =>
        RANKED_WEEKLY_MISSIONS.some((mission) => mission.id === id)))]
      : []
  };
  const ownedProfileFrames = [...new Set([
    "default_cyan",
    "cyber_matrix",
    "aurora_boreal",
    ...(Array.isArray(nextAccount.ownedProfileFrames) ? nextAccount.ownedProfileFrames : [])
  ].filter((id) => typeof id === "string" && /^[a-z0-9_-]{1,60}$/i.test(id)))];
  const equippedProfileFrame = ownedProfileFrames.includes(nextAccount.equippedProfileFrame)
    ? nextAccount.equippedProfileFrame
    : "default_cyan";
  const accuracyGame = nextAccount.accuracyGame && typeof nextAccount.accuracyGame === "object"
    ? nextAccount.accuracyGame
    : {};
  const savedWelcomeOffer = nextAccount.welcomeOffer && typeof nextAccount.welcomeOffer === "object"
    ? nextAccount.welcomeOffer
    : {};
  const eventProgress = nextAccount.eventProgress && typeof nextAccount.eventProgress === "object"
    ? Object.fromEntries(Object.entries(nextAccount.eventProgress)
      .filter(([eventId, score]) => typeof eventId === "string" && Number.isSafeInteger(score) && score >= 0)
      .map(([eventId, score]) => [eventId, boundedInteger(score, MAX_GAME_SCORE)]))
    : {};
  const eventPhaseProgress = nextAccount.eventPhaseProgress &&
    typeof nextAccount.eventPhaseProgress === "object" && !Array.isArray(nextAccount.eventPhaseProgress)
    ? Object.fromEntries(Object.entries(nextAccount.eventPhaseProgress)
      .filter(([eventId, phase]) => /^[a-z0-9_-]{1,80}$/i.test(eventId) &&
        Number.isSafeInteger(phase) && phase >= 0)
      .map(([eventId, phase]) => [eventId, boundedInteger(phase, 11)]))
    : {};
  const savedDailyScoreChallenge = nextAccount.dailyScoreChallenge &&
    typeof nextAccount.dailyScoreChallenge === "object"
    ? nextAccount.dailyScoreChallenge
    : {};
  const dailyScoreChallenge = {
    dateKey: /^\d{4}-\d{2}-\d{2}$/.test(savedDailyScoreChallenge.dateKey)
      ? savedDailyScoreChallenge.dateKey
      : "",
    score: Number.isSafeInteger(savedDailyScoreChallenge.score) && savedDailyScoreChallenge.score >= 0
      ? Math.min(savedDailyScoreChallenge.score, DAILY_SCORE_TARGET)
      : 0,
    rewarded: savedDailyScoreChallenge.rewarded === true &&
      savedDailyScoreChallenge.score >= DAILY_SCORE_TARGET
  };
  const savedFrostTokenRace = nextAccount.frostTokenRace && typeof nextAccount.frostTokenRace === "object"
    ? nextAccount.frostTokenRace
    : {};
  const savedBadges = nextAccount.badges && typeof nextAccount.badges === "object" ? nextAccount.badges : {};
  const badges = Object.fromEntries(Object.entries(savedBadges)
    .filter(([id, earnedAt]) => typeof id === "string" && Number.isSafeInteger(earnedAt) && earnedAt > 0));
  let skillCards = boundedInteger(nextAccount.skillCards, MAX_CURRENCY_BALANCE);
  let lastBreathCardGranted = nextAccount.lastBreathCardGranted === true;
  if (Date.now() >= GAME_VERSION_12_RELEASE_AT && badges["last-warrior"] &&
    !lastBreathCardGranted && skillCards < MAX_CURRENCY_BALANCE) {
    skillCards += 1;
    lastBreathCardGranted = true;
  }
  const equippedBadges = Array.isArray(nextAccount.equippedBadges)
    ? [...new Set(nextAccount.equippedBadges.filter((id) =>
      typeof id === "string" && /^[a-z0-9-]{1,60}$/i.test(id)))].slice(0, 3)
    : [];
  const savedTenPacks = nextAccount.startingAbilityTenPacks && typeof nextAccount.startingAbilityTenPacks === "object"
    ? nextAccount.startingAbilityTenPacks
    : {};
  const startingAbilityTenPacks = Object.fromEntries(STARTING_ABILITIES.map((ability) => [
    ability.id,
    Number.isSafeInteger(savedTenPacks[ability.id]) && savedTenPacks[ability.id] >= 0
      ? savedTenPacks[ability.id]
      : 0
  ]));
  const medals = Array.isArray(nextAccount.medals)
    ? nextAccount.medals.filter((medal) => medal && /^\d{4}-\d{2}-\d{2}$/.test(medal.weekId) &&
      ["gold", "silver", "bronze"].includes(medal.tier) &&
      ["players", "ai"].includes(medal.mode) &&
      Number.isSafeInteger(medal.awardedAt) && medal.awardedAt > 0)
    : [];
  const weeklyCompetition = nextAccount.weeklyCompetition && typeof nextAccount.weeklyCompetition === "object"
    ? nextAccount.weeklyCompetition
    : {};
  const weeklyHistory = Array.isArray(nextAccount.weeklyHistory)
    ? nextAccount.weeklyHistory.filter((week) => week && /^\d{4}-\d{2}-\d{2}$/.test(week.weekId) &&
      Number.isSafeInteger(week.score) && week.score >= 0 &&
      Array.isArray(week.aiScores) &&
      week.aiScores.every((score) => Number.isSafeInteger(score) && score >= 0))
      .map((week) => ({
        ...week,
        score: boundedInteger(week.score, MAX_GAME_SCORE),
        aiScores: week.aiScores.map((score) => boundedInteger(score, MAX_GAME_SCORE))
      })).slice(-8)
    : [];
  const settledWeeks = Array.isArray(nextAccount.settledWeeks)
    ? [...new Set(nextAccount.settledWeeks.filter((weekId) => /^\d{4}-\d{2}-\d{2}$/.test(weekId)))].slice(-8)
    : [];
  const savedBattlePass = nextAccount.battlePass && typeof nextAccount.battlePass === "object"
    ? nextAccount.battlePass
    : null;
  const activePassSeasonId = battlePassData?.seasonId || "neon-pass-2026";
  const passSeasonProgress = savedBattlePass?.seasonProgress &&
    typeof savedBattlePass.seasonProgress === "object" && !Array.isArray(savedBattlePass.seasonProgress)
    ? { ...savedBattlePass.seasonProgress }
    : {};
  const savedPassSeasonId = savedBattlePass?.seasonId || "neon-pass-2026";
  const passProgressFields = [
    "level", "tokens", "extraTokens", "premium", "freeClaimed", "premiumClaimed",
    "abilityCharges", "startingAbilityCharges", "treeLevel", "selectedTreeLevel", "lightsMode", "sunStage",
    "sunLevel", "sunShieldStage"
  ];
  if (savedBattlePass && savedPassSeasonId !== activePassSeasonId &&
    !passSeasonProgress[savedPassSeasonId]) {
    passSeasonProgress[savedPassSeasonId] = Object.fromEntries(passProgressFields
      .filter((field) => Object.hasOwn(savedBattlePass, field))
      .map((field) => [field, savedBattlePass[field]]));
  }
  const activePassProgress = savedPassSeasonId === activePassSeasonId
    ? savedBattlePass
    : passSeasonProgress[activePassSeasonId] || {};
  const ownedSkins = Array.isArray(nextAccount.ownedSkins)
    ? [...new Set(nextAccount.ownedSkins.filter((skinId) => typeof skinId === "string" && /^[a-z0-9-]{1,60}$/i.test(skinId)))]
    : Object.values(defaultSkins);
  if ([...SUN_STAGE_SKIN_IDS].some((skinId) => ownedSkins.includes(skinId)) &&
    !ownedSkins.includes("ship-sun")) {
    ownedSkins.push("ship-sun");
  }
  const savedTrials = nextAccount.trialSkinExpiresAt && typeof nextAccount.trialSkinExpiresAt === "object" &&
    !Array.isArray(nextAccount.trialSkinExpiresAt)
    ? nextAccount.trialSkinExpiresAt
    : {};
  const trialSkinExpiresAt = Object.fromEntries(Object.entries(savedTrials)
    .filter(([skinId, expiresAt]) => BATTLE_PASS_TRIAL_SKIN_IDS.has(skinId) &&
      Number.isSafeInteger(expiresAt) && expiresAt > Date.now()));
  const ownedSkinSet = new Set(ownedSkins);
  const adminPreviewSkinIds = getAdminPreviewSkinIds(nextAccount);
  const legacySunStage = activePassSeasonId === "neon-pass-2026"
    ? getLegacySunStage(ownedSkins, nextAccount.equippedSkins?.ship)
    : 1;
  const equippedSkins = Object.fromEntries(skinCategories.map((category) => {
    const storedSkinId = nextAccount.equippedSkins?.[category];
    const skinId = category === "ship" && SUN_STAGE_SKIN_IDS.has(storedSkinId)
      ? "ship-sun"
      : storedSkinId;
    return [category, typeof skinId === "string" &&
      (skinId === defaultSkins[category] || ownedSkinSet.has(skinId) ||
        trialSkinExpiresAt[skinId] > Date.now() || adminPreviewSkinIds.has(skinId))
      ? skinId
      : defaultSkins[category]];
  }));
  const eligibleShipSkillIds = new Set((skinData?.categories?.ship || [])
    .filter((skin) => ["epic", "legendary", "mythic"].includes(skin.rarity) &&
      ownedSkinSet.has(skin.id))
    .map((skin) => skin.id));
  const savedShipSkills = nextAccount.shipSkills && typeof nextAccount.shipSkills === "object" &&
    !Array.isArray(nextAccount.shipSkills) ? nextAccount.shipSkills : {};
  const shipSkills = Object.fromEntries(Object.entries(savedShipSkills)
    .filter(([skinId, skillId]) => eligibleShipSkillIds.has(skinId) &&
      skillId === LAST_BREATH_SKILL_ID));
  const ownedNameColors = new Set([
    ...DEFAULT_NAME_COLORS,
    ...(Array.isArray(nextAccount.ownedNameColors)
      ? nextAccount.ownedNameColors.filter((color) =>
        Object.hasOwn(NAME_COLORS, color) &&
        (color !== "gold" || nextAccount.admEnabled === true ||
          (Array.isArray(nextAccount.inbox?.rewards) && nextAccount.inbox.rewards.some((reward) =>
            reward.source === "admin" && reward.type === "name-color" &&
            reward.color === "gold" && reward.claimed === true))))
      : [])
  ]);
  if (savedBattlePass?.premium === true &&
    Array.isArray(savedBattlePass.premiumClaimed) && savedBattlePass.premiumClaimed.includes(25)) {
    ownedNameColors.add("gold");
  }
  const selectedNameColor = ownedNameColors.has(nextAccount.nameColor) ? nextAccount.nameColor : "gray";
  const vaultItems = normalizeVaultItems(nextAccount.vaultItems);
  const legacyMissionDrops = Number.isSafeInteger(nextAccount.missionDropCredits) && nextAccount.missionDropCredits > 0
    ? nextAccount.missionDropCredits
    : 0;
  const legacyPassDrops = Number.isSafeInteger(savedBattlePass?.dropCharges) && savedBattlePass.dropCharges > 0
    ? savedBattlePass.dropCharges
    : 0;
  if (legacyMissionDrops) {
    vaultItems.push({ id: randomHex(8), type: "mission-drop", quantity: legacyMissionDrops, acquiredAt: Date.now() });
  }
  if (legacyPassDrops) {
    vaultItems.push({ id: randomHex(8), type: "pass-drop", quantity: legacyPassDrops, acquiredAt: Date.now() });
  }
  const maximumPassLevel = battlePassData?.levels?.length || 40;
  const passLevel = Number.isSafeInteger(activePassProgress?.level)
    ? clamp(activePassProgress.level, 1, maximumPassLevel)
    : 1;
  const passTokenRequirement = battlePassData?.levelRequirements?.[passLevel - 1] || 25;
  const battlePass = {
    seasonId: activePassSeasonId,
    seasonProgress: passSeasonProgress,
    level: passLevel,
    tokens: passLevel >= maximumPassLevel
      ? 0
      : Number.isSafeInteger(activePassProgress?.tokens)
        ? clamp(activePassProgress.tokens, 0, passTokenRequirement - 1)
        : 0,
    extraTokens: Number.isSafeInteger(activePassProgress?.extraTokens)
      ? clamp(activePassProgress.extraTokens, 0, 14)
      : 0,
    premium: activePassProgress?.premium === true,
    freeClaimed: Array.isArray(activePassProgress?.freeClaimed)
      ? [...new Set(activePassProgress.freeClaimed.filter((level) =>
        Number.isSafeInteger(level) && level >= 1 && level <= passLevel))]
      : [1],
    premiumClaimed: Array.isArray(activePassProgress?.premiumClaimed)
      ? [...new Set(activePassProgress.premiumClaimed.filter((level) =>
        Number.isSafeInteger(level) && level >= 1 && level <= passLevel))]
      : [],
    abilityCharges: Number.isSafeInteger(activePassProgress?.abilityCharges) && activePassProgress.abilityCharges >= 0
      ? activePassProgress.abilityCharges
      : 1,
    startingAbilityCharges: Object.fromEntries(STARTING_ABILITIES.map((ability) => [
      ability.id,
      Number.isSafeInteger(activePassProgress?.startingAbilityCharges?.[ability.id]) &&
        activePassProgress.startingAbilityCharges[ability.id] >= 0
        ? activePassProgress.startingAbilityCharges[ability.id]
        : 0
    ])),
    dropCharges: 0,
    treeLevel: Number.isSafeInteger(activePassProgress?.treeLevel)
      ? clamp(activePassProgress.treeLevel, nextAccount.ownedSkins?.includes("ship-christmas-tree") ? 1 : 0, 3)
      : nextAccount.ownedSkins?.includes("ship-christmas-tree") ? 1 : 0,
    selectedTreeLevel: Number.isSafeInteger(activePassProgress?.selectedTreeLevel)
      ? clamp(activePassProgress.selectedTreeLevel, 1, Number.isSafeInteger(activePassProgress?.treeLevel)
        ? clamp(activePassProgress.treeLevel, 1, 3)
        : 1)
      : clamp(activePassProgress?.treeLevel || 1, 1, 3),
    lightsMode: LIGHTS_MODES.includes(activePassProgress?.lightsMode) ? activePassProgress.lightsMode : "off",
    sunLevel: Number.isSafeInteger(activePassProgress?.sunLevel)
      ? clamp(Math.max(activePassProgress.sunLevel, legacySunStage), 1, 3)
      : Number.isSafeInteger(activePassProgress?.sunStage)
        ? clamp(Math.max(activePassProgress.sunStage, legacySunStage), 1, 3)
        : legacySunStage,
    sunStage: Number.isSafeInteger(activePassProgress?.sunStage)
      ? clamp(activePassProgress.sunStage, 1, Number.isSafeInteger(activePassProgress?.sunLevel)
        ? clamp(Math.max(activePassProgress.sunLevel, legacySunStage), 1, 3)
        : Number.isSafeInteger(activePassProgress?.sunStage)
          ? clamp(Math.max(activePassProgress.sunStage, legacySunStage), 1, 3)
          : legacySunStage)
      : legacySunStage,
    sunShieldStage: Number.isSafeInteger(activePassProgress?.sunShieldStage)
      ? clamp(activePassProgress.sunShieldStage, 1, Number.isSafeInteger(activePassProgress?.sunLevel)
        ? clamp(activePassProgress.sunLevel, 1, 3)
        : Number.isSafeInteger(activePassProgress?.sunStage)
          ? clamp(activePassProgress.sunStage, 1, 3)
          : 1)
      : 1
  };
  const normalized = {
    ...nextAccount,
    guestMode: nextAccount.guestMode === true && !nextAccount.cloudUid,
    ownedSkins,
    favoriteSkins: normalizeFavoriteSkins(nextAccount.favoriteSkins),
    equippedSkins,
    trialSkinExpiresAt,
    ownedNameColors: [...ownedNameColors],
    nameColor: selectedNameColor,
    adminRole: ["provisional", "permanent"].includes(nextAccount.adminRole) ? nextAccount.adminRole : null,
    adminMode: Boolean(nextAccount.cloudUid && ["provisional", "permanent"].includes(nextAccount.adminRole)),
    admEnabled: Boolean(nextAccount.cloudUid && nextAccount.admEnabled === true),
    usernameChangedAt: Number.isSafeInteger(nextAccount.usernameChangedAt) && nextAccount.usernameChangedAt > 0
      ? nextAccount.usernameChangedAt
      : 0,
    admPassGiftCount: Number.isSafeInteger(nextAccount.admPassGiftCount) && nextAccount.admPassGiftCount >= 0
      ? nextAccount.admPassGiftCount
      : 0,
    migrationDeadlineAt: Number.isSafeInteger(nextAccount.migrationDeadlineAt)
      ? nextAccount.migrationDeadlineAt
      : 0,
    debugEnabled: nextAccount.debugEnabled === true,
    rankedModeUnlocked: nextAccount.rankedModeUnlocked === true,
    rankedProfileVisible: nextAccount.rankedProfileVisible === true,
    battlePassCollectionVisible: nextAccount.battlePassCollectionVisible !== false,
    coins: boundedInteger(nextAccount.coins, MAX_CURRENCY_BALANCE),
    skillCards,
    lastBreathLevel: Number.isSafeInteger(nextAccount.lastBreathLevel)
      ? clamp(nextAccount.lastBreathLevel, 1, LAST_BREATH_CARD_REQUIREMENTS.length + 1)
      : 1,
    lastBreathCardGranted,
    clanCoinsSpent: boundedInteger(nextAccount.clanCoinsSpent, MAX_CURRENCY_BALANCE),
    diamonds: boundedInteger(nextAccount.diamonds, MAX_CURRENCY_BALANCE),
    giantRouletteTickets: boundedInteger(nextAccount.giantRouletteTickets, Number.MAX_SAFE_INTEGER),
    bestScore: boundedInteger(nextAccount.bestScore, MAX_GAME_SCORE),
    friendPassGiftCount: Number.isSafeInteger(nextAccount.friendPassGiftCount) && nextAccount.friendPassGiftCount >= 0
      ? nextAccount.friendPassGiftCount
      : 0,
    friendResourceGiftCount: Number.isSafeInteger(nextAccount.friendResourceGiftCount) && nextAccount.friendResourceGiftCount >= 0
      ? nextAccount.friendResourceGiftCount
      : 0,
    friendGiftCoinsSpent: Number.isSafeInteger(nextAccount.friendGiftCoinsSpent) && nextAccount.friendGiftCoinsSpent >= 0
      ? nextAccount.friendGiftCoinsSpent
      : 0,
    friendGiftDiamondsSpent: Number.isSafeInteger(nextAccount.friendGiftDiamondsSpent) && nextAccount.friendGiftDiamondsSpent >= 0
      ? nextAccount.friendGiftDiamondsSpent
      : 0,
    moneyVoid: Math.min(MAX_MONEY_VOID_CENTS,
      Number.isSafeInteger(nextAccount.moneyVoid) && nextAccount.moneyVoid >= 0
        ? nextAccount.moneyVoidSchema === 2 ? nextAccount.moneyVoid : nextAccount.moneyVoid * 100
        : 0),
    moneyVoidSchema: 2,
    premiumPassVouchers: boundedInteger(nextAccount.premiumPassVouchers, MAX_CURRENCY_BALANCE),
    neonStoreDiamondCredits: boundedInteger(nextAccount.neonStoreDiamondCredits, MAX_CURRENCY_BALANCE),
    eventProgress,
    eventPhaseProgress,
    closeCallRetryAt: Number.isSafeInteger(nextAccount.closeCallRetryAt) &&
      nextAccount.closeCallRetryAt > 0 ? nextAccount.closeCallRetryAt : 0,
    shipSkills,
    dailyScoreChallenge,
    creatorOfficial: nextAccount.creatorOfficial === true,
    frostTokenRace: {
      tokens: Number.isSafeInteger(savedFrostTokenRace.tokens) && savedFrostTokenRace.tokens >= 0
        ? savedFrostTokenRace.tokens
        : 0,
      boostExpiresAt: Number.isSafeInteger(savedFrostTokenRace.boostExpiresAt) && savedFrostTokenRace.boostExpiresAt > 0
        ? savedFrostTokenRace.boostExpiresAt
        : 0
    },
    badges,
    equippedBadges,
    medals,
    startingAbilityTenPacks,
    missionDropCredits: 0,
    vaultItems,
    bossesDefeated: Number.isSafeInteger(nextAccount.bossesDefeated) && nextAccount.bossesDefeated >= 0
      ? nextAccount.bossesDefeated
      : 0,
    weeklyTop1Wins: Number.isSafeInteger(nextAccount.weeklyTop1Wins) && nextAccount.weeklyTop1Wins >= 0
      ? nextAccount.weeklyTop1Wins
      : 0,
    weeklyCompetition: {
      weekId: /^\d{4}-\d{2}-\d{2}$/.test(weeklyCompetition.weekId) ? weeklyCompetition.weekId : "",
      score: boundedInteger(weeklyCompetition.score, MAX_GAME_SCORE),
      aiScores: Array.isArray(weeklyCompetition.aiScores) &&
        weeklyCompetition.aiScores.every((score) => Number.isSafeInteger(score) && score >= 0)
        ? weeklyCompetition.aiScores.slice(0, 5).map((score) => boundedInteger(score, MAX_GAME_SCORE))
        : []
    },
    rankedLeague,
    rankedWeeklyMissions,
    ownedProfileFrames,
    equippedProfileFrame,
    weeklyHistory,
    settledWeeks,
    battlePass,
    luckDropsOpened: Number.isSafeInteger(nextAccount.luckDropsOpened) && nextAccount.luckDropsOpened >= 0 ? nextAccount.luckDropsOpened : 0,
    redeemedPromoCodes,
    inbox: { messages, rewards: trimInboxRewards(rewards) },
    welcomeOffer: {
      available: savedWelcomeOffer.available === true,
      purchased: savedWelcomeOffer.purchased === true,
      expiresAt: Number.isSafeInteger(savedWelcomeOffer.expiresAt) && savedWelcomeOffer.expiresAt > 0
        ? savedWelcomeOffer.expiresAt
        : 0
    },
    passPresalePurchased: nextAccount.passPresalePurchased === true,
    passPresalePurchases: [...new Set((Array.isArray(nextAccount.passPresalePurchases)
      ? nextAccount.passPresalePurchases
      : []).filter((seasonId) => typeof seasonId === "string" && /^[a-z0-9-]{1,80}$/i.test(seasonId)))],
    purchasedDiamondOffers: [...new Set((Array.isArray(nextAccount.purchasedDiamondOffers)
      ? nextAccount.purchasedDiamondOffers
      : []).filter((offerId) => typeof offerId === "string" && /^[a-z0-9-]{1,80}$/i.test(offerId)))],
    releaseNotesSeenVersion: nextAccount.releaseNotesSeenVersion === currentGameVersion()
      ? currentGameVersion()
      : "",
    neonLoginEventProgress: normalizeLoginEventProgress(nextAccount.neonLoginEventProgress, 15),
    neonSolarLoginEventProgress: normalizeLoginEventProgress(nextAccount.neonSolarLoginEventProgress, 20),
    accuracyGame: {
      nextAvailableAt: Number.isSafeInteger(accuracyGame.nextAvailableAt) && accuracyGame.nextAvailableAt > 0
        ? accuracyGame.nextAvailableAt
        : 0
    },
    upgrades,
    nextUpgradePrices
  };
  if (normalized.adminMode) {
    normalized.coins = ADM_BALANCE;
    normalized.diamonds = ADM_BALANCE;
    normalized.moneyVoid = ADM_BALANCE;
    normalized.ownedSkins = [...new Set([
      ...normalized.ownedSkins,
      ...(skinData ? skinCategories.flatMap((category) => skinData.categories[category].map((skin) => skin.id)) : [])
    ])];
    normalized.ownedProfileFrames = [...new Set([
      ...normalized.ownedProfileFrames,
      ...(profileFrameData?.frames || []).map((frame) => frame.id)
    ])];
    normalized.ownedNameColors = [...new Set([
      ...normalized.ownedNameColors,
      ...Object.keys(NAME_COLORS)
    ])];
    normalized.badges = {
      ...normalized.badges,
      ...Object.fromEntries((badgeData?.badges || []).map((badge) => [
        badge.id,
        normalized.badges[badge.id] || Date.now()
      ]))
    };
    normalized.upgrades = Object.fromEntries(["damage", "hull", "shield"]
      .map((type) => [type, MAX_UPGRADE_LEVEL]));
    normalized.nextUpgradePrices = { damage: null, hull: null, shield: null };
    normalized.battlePass = {
      ...normalized.battlePass,
      level: maximumPassLevel,
      tokens: 0,
      premium: true,
      abilityCharges: Number.MAX_SAFE_INTEGER,
      startingAbilityCharges: Object.fromEntries(STARTING_ABILITIES
        .map((ability) => [ability.id, Number.MAX_SAFE_INTEGER])),
      dropCharges: 0,
      treeLevel: 3
    };
  }
  if (normalized.admEnabled) {
    normalized.coins = ADM_BALANCE;
    normalized.diamonds = ADM_BALANCE;
    normalized.ownedSkins = [...new Set([
      ...normalized.ownedSkins,
      ...(skinData ? skinCategories.flatMap((category) => skinData.categories[category].map((skin) => skin.id)) : [])
    ])];
    normalized.ownedProfileFrames = [...new Set([
      ...normalized.ownedProfileFrames,
      ...(profileFrameData?.frames || []).map((frame) => frame.id)
    ])];
    normalized.ownedNameColors = [...new Set([
      ...normalized.ownedNameColors,
      ...Object.keys(NAME_COLORS)
    ])];
    normalized.badges = {
      ...normalized.badges,
      ...Object.fromEntries((badgeData?.badges || []).map((badge) => [
        badge.id,
        normalized.badges[badge.id] || Date.now()
      ])),
      "admin-account": normalized.badges["admin-account"] || Date.now()
    };
  }
  return normalized;
}

function migrateLegacyInboxRewards(savedAccount) {
  if (!skinData) return savedAccount;
  const inboxRewards = savedAccount.inbox.rewards.slice();
  const owned = new Set(savedAccount.ownedSkins);
  let nextCoins = savedAccount.coins;
  let nextDiamonds = savedAccount.diamonds;
  let changed = false;
  const migratedAt = Date.now();
  for (let index = 0; index < inboxRewards.length; index++) {
    const reward = inboxRewards[index];
    if (reward.claimed || reward.source === "promo-code") continue;
    if (!["luck-drop", "accuracy-game"].includes(reward.source)) continue;
    if (reward.type === "coins") {
      nextCoins += reward.amount;
    } else if (reward.type === "diamonds") {
      nextDiamonds += reward.amount;
    } else if (reward.type === "skin") {
      if (!findSkin(reward.skinId)) continue;
      if (owned.has(reward.skinId)) nextCoins += reward.fallbackCoins;
      else owned.add(reward.skinId);
    }
    if (!Number.isSafeInteger(nextCoins) || !Number.isSafeInteger(nextDiamonds)) {
      throw new Error(t("rewardBalanceError"));
    }
    inboxRewards[index] = {
      ...reward,
      claimed: true,
      claimedAt: migratedAt,
      migratedToWallet: true
    };
    changed = true;
  }
  return changed
    ? {
      ...savedAccount,
      coins: nextCoins,
      diamonds: nextDiamonds,
      ownedSkins: [...owned],
      inbox: { ...savedAccount.inbox, rewards: trimInboxRewards(inboxRewards) }
    }
    : savedAccount;
}

function nextUpgradePrice(level) {
  return Math.floor(Math.random() * (200 * level + 1)) + 100 * level;
}

function upgradeValue(type, level = account?.upgrades?.[type] ?? 1) {
  if (type === "damage") return Math.max(1, level);
  if (type === "hull") return INITIAL_LIVES + Math.max(0, level - 1);
  if (type === "shield" && selectedSkins.shield === "shield-eclipse") return Math.max(1, level) + 2;
  if (type === "shield" && selectedSkins.shield === "shield-frost-race") return Math.max(1, level - 1);
  return Math.max(1, level);
}

function balanceNeon01Level() {
  if (!account?.upgrades) return 1;
  const levels = ["damage", "hull", "shield"].map((type) =>
    Number.isInteger(account.upgrades[type])
      ? Math.max(1, Math.min(MAX_UPGRADE_LEVEL, account.upgrades[type]))
      : 1
  );
  return Math.min(...levels);
}

function balanceNeon01Config() {
  return BALANCE_NEON_01[balanceNeon01Level()];
}

function renderUpgrades() {
  if (!account) return;
  const damage = upgradeValue("damage");
  const hull = upgradeValue("hull");
  const shield = upgradeValue("shield");
  const descriptions = {
    damage: `${t("upgradeDamage")} · ${damage} ${t("damageValue")}`,
    hull: `${t("upgradeHull")} · ${hull} ${t(hull === 1 ? "hullValueSingular" : "hullValue")}`,
    shield: `${t("upgradeShield")} · ${shield} ${t(shield === 1 ? "shieldValueSingular" : "shieldValue")}`
  };
  $("#evolution-list").replaceChildren(...["damage", "hull", "shield"].map((type) => {
    const level = account.upgrades[type];
    const card = document.createElement("article");
    card.className = "evolution-card";
    const title = document.createElement("h3");
    title.textContent = t(`upgrade${type[0].toUpperCase()}${type.slice(1)}`);
    const currentValue = document.createElement("p");
    currentValue.textContent = descriptions[type];
    const levelLabel = document.createElement("span");
    levelLabel.className = "evolution-level";
    levelLabel.textContent = `${t("level")} ${level}/${MAX_UPGRADE_LEVEL}`;
    const button = document.createElement("button");
    button.className = "small-button upgrade-button";
    button.type = "button";
    button.dataset.upgradeType = type;
    if (level >= MAX_UPGRADE_LEVEL) {
      button.textContent = t("maxLevel");
      button.disabled = true;
    } else {
      playSound("success");
      const price = account.nextUpgradePrices[type];
      button.textContent = `${t("upgrade")} · ${price.toLocaleString(language)} ${t("coins")}`;
      button.disabled = coins < price;
    }
    card.append(title, currentValue, levelLabel, button);
    return card;
  }));
  renderShipSkills();
}

function eligibleShipSkillSkins() {
  return (skinData?.categories?.ship || []).filter((skin) =>
    ["epic", "legendary", "mythic"].includes(skin.rarity));
}

function specialShipSkillOptions() {
  const shipSkins = skinData?.categories?.ship || [];
  return Object.entries(SPECIAL_SHIP_ABILITIES).map(([skinId, ability]) => {
    const skin = shipSkins.find((entry) => entry.id === skinId);
    if (!skin) throw new Error(`Skin de habilidade especial não encontrada: ${skinId}.`);
    return {
      skin,
      ability,
      available: hasSkinAccess(account, skinId),
      hullLocked: skinId === "ship-special-ice" && upgradeValue("hull") <= 4,
      equipped: account.equippedSkins.ship === skinId
    };
  });
}

function hasLastBreathEquipped(shipId = selectedSkins.ship) {
  return Boolean(account?.badges?.["last-warrior"] &&
    account.shipSkills?.[shipId] === LAST_BREATH_SKILL_ID);
}

function hasEquippedShipSkill(shipId) {
  return Boolean(activeSkinCategory === "ship" &&
    ((SPECIAL_SHIP_ABILITIES[shipId] && selectedSkins.ship === shipId) ||
      hasLastBreathEquipped(shipId)));
}

function configureEvolutionView(skillOnly) {
  const panel = $(".evolution-panel");
  panel.classList.toggle("skills-only", skillOnly);
  $("#evolution-title").textContent = t(skillOnly ? "shipSkillsTitle" : "evolution");
  $("#evolution-back-button").dataset.screen = skillOnly ? "skins" : "home";
  $("#ship-skill-panel").setAttribute(
    "aria-labelledby",
    skillOnly ? "evolution-title" : "ship-skills-title"
  );
}

function lastBreathDurationSeconds(level = account?.lastBreathLevel || 1) {
  const safeLevel = Number.isSafeInteger(level)
    ? clamp(level, 1, LAST_BREATH_CARD_REQUIREMENTS.length + 1)
    : 1;
  return LAST_BREATH_BASE_DURATION_SECONDS + (safeLevel - 1) * LAST_BREATH_SECONDS_PER_LEVEL;
}

function renderShipSkills() {
  const section = $("#ship-skill-panel");
  if (!section || !account || !skinData) return;
  const categoryTabs = $$("[data-ship-skill-category]", section);
  categoryTabs.forEach((tab) => {
    const selected = tab.dataset.shipSkillCategory === activeShipSkillCategory;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  const list = $("#ship-skill-list");
  const activeTab = categoryTabs.find((tab) => tab.dataset.shipSkillCategory === activeShipSkillCategory);
  if (shipSkillOnlyView) list.setAttribute("aria-labelledby", "evolution-title");
  else if (activeTab) list.setAttribute("aria-labelledby", activeTab.id);
  const status = $("#ship-skill-status");
  const categoryHintKey = activeShipSkillCategory === "shield"
    ? "shipSkillCategoryHintShield"
    : activeShipSkillCategory === "shot"
      ? "shipSkillCategoryHintShot"
      : "";
  status.textContent = categoryHintKey ? t(categoryHintKey) : "";
  list.replaceChildren();

  if (activeShipSkillCategory !== "ship") {
    const empty = document.createElement("p");
    empty.className = "section-copy ship-skill-empty";
    empty.textContent = t(activeShipSkillCategory === "shield"
      ? "shipSkillNoShieldAbilities"
      : "shipSkillNoShotAbilities");
    list.append(empty);
    return;
  }

  const nativeSkillCards = specialShipSkillOptions().map((option) => {
    const { skin, ability, available, hullLocked, equipped } = option;
    const card = document.createElement("article");
    card.className = "ship-skill-option";
    const heading = document.createElement("strong");
    heading.textContent = `${ability.icon} ${t(`ability${ability.id[0].toUpperCase()}${ability.id.slice(1)}`)}`;
    const description = document.createElement("p");
    const descriptionKey = `shipSkillDescription${ability.id[0].toUpperCase()}${ability.id.slice(1)}`;
    description.textContent = t(descriptionKey);
    const equip = document.createElement("button");
    equip.className = "small-button";
    equip.type = "button";
    equip.dataset.equipSpecialShip = skin.id;
    equip.disabled = !available || hullLocked || equipped;
    equip.textContent = equipped
      ? t("shipSkillSpecialEquipped")
      : !available
        ? t("shipSkillSpecialLocked")
        : hullLocked
          ? t("iceHullRequirement")
          : t("shipSkillSpecialEquip");
    card.append(heading, description, equip);
    return card;
  });
  const eligibleShips = eligibleShipSkillSkins().filter((skin) =>
    account.ownedSkins.includes(skin.id));
  const targetSkin = eligibleShips.find((skin) => skin.id === selectedShipSkillSkin) ||
    eligibleShips.find((skin) => skin.id === account.equippedSkins.ship) ||
    eligibleShips[0] || null;
  selectedShipSkillSkin = targetSkin?.id || "";
  const unlocked = Boolean(account.badges?.["last-warrior"]);
  const lastBreathEquipped = targetSkin &&
    account.shipSkills?.[targetSkin.id] === LAST_BREATH_SKILL_ID;
  const lastBreathCard = document.createElement("article");
  lastBreathCard.className = "ship-skill-option";
  const lastBreathHeading = document.createElement("strong");
  lastBreathHeading.textContent = t("lastBreathTitle");
  const lastBreathDescription = document.createElement("p");
  lastBreathDescription.textContent = t("lastBreathDescription");
  const lastBreathLevel = account.lastBreathLevel || 1;
  const lastBreathDuration = document.createElement("small");
  lastBreathDuration.textContent = `${t("lastBreathLevel").replace("{level}", String(lastBreathLevel))} · ${
    t("lastBreathDuration").replace("{seconds}", String(lastBreathDurationSeconds(lastBreathLevel)))
  }`;
  const progressionAvailable = isVersion12BannerAvailable();
  const progression = document.createElement("div");
  progression.className = "skill-card-progress";
  if (progressionAvailable && unlocked && lastBreathLevel <= LAST_BREATH_CARD_REQUIREMENTS.length) {
    const required = LAST_BREATH_CARD_REQUIREMENTS[lastBreathLevel - 1];
    const progress = document.createElement("progress");
    progress.className = "skill-card-progress-bar";
    progress.max = required;
    progress.value = Math.min(account.skillCards, required);
    progress.setAttribute("aria-label", t("skillCards"));
    const progressLabel = document.createElement("small");
    progressLabel.textContent = t("lastBreathCardProgress")
      .replace("{available}", String(account.skillCards))
      .replace("{required}", String(required));
    const upgradeButton = document.createElement("button");
    upgradeButton.className = "small-button";
    upgradeButton.type = "button";
    upgradeButton.dataset.upgradeLastBreath = "true";
    const cost = 50 * lastBreathLevel;
    upgradeButton.textContent = `${t("lastBreathUpgrade")} · ${cost.toLocaleString(language)} ${t("coins")}`;
    upgradeButton.disabled = account.skillCards < required || account.coins < cost;
    progression.append(progress, progressLabel, upgradeButton);
  } else if (progressionAvailable && unlocked) {
    const maximum = document.createElement("small");
    maximum.textContent = t("lastBreathMaximum");
    progression.append(maximum);
  }
  const lastBreathEquip = document.createElement("button");
  lastBreathEquip.className = "neon-button cyan";
  lastBreathEquip.type = "button";
  if (targetSkin) lastBreathEquip.dataset.equipShipSkill = targetSkin.id;
  lastBreathEquip.disabled = !targetSkin || !unlocked || lastBreathEquipped;
  lastBreathEquip.textContent = lastBreathEquipped
    ? t("shipSkillEquipped")
    : !unlocked
      ? t("shipSkillUnlockHint")
      : targetSkin
        ? t("shipSkillEquip")
        : t("shipSkillLastBreathNoTarget");
  lastBreathCard.append(
    lastBreathHeading,
    lastBreathDescription,
    lastBreathDuration,
    progression,
    lastBreathEquip
  );
  list.replaceChildren(...nativeSkillCards, lastBreathCard);
}

function purchaseLastBreathUpgrade() {
  if (!account || !isVersion12BannerAvailable() || !account.badges?.["last-warrior"]) return;
  const level = account.lastBreathLevel || 1;
  if (level > LAST_BREATH_CARD_REQUIREMENTS.length) return;
  const cards = LAST_BREATH_CARD_REQUIREMENTS[level - 1];
  const coinsCost = 50 * level;
  openSpendConfirmation({
    title: t("lastBreathTitle"),
    description: t("spendDescription"),
    currency: "coins",
    amount: coinsCost,
    secondary: { currency: "skillCards", amount: cards },
    onConfirm: () => completeLastBreathUpgrade(level, cards, coinsCost)
  });
}

function completeLastBreathUpgrade(level, cards, coinsCost) {
  if (!account || account.lastBreathLevel !== level ||
    account.skillCards < cards || account.coins < coinsCost ||
    !account.badges?.["last-warrior"]) return false;
  try {
    persistAccount({
      ...account,
      coins: account.admEnabled ? account.coins : account.coins - coinsCost,
      skillCards: account.skillCards - cards,
      lastBreathLevel: level + 1
    });
    recordMissionMetric("coinsSpent", coinsCost);
    renderShipSkills();
    showToast(t("lastBreathUpgradeSuccess").replace("{level}", String(level + 1)));
    return true;
  } catch (error) {
    showToast(error.message);
    return false;
  }
}

function equipSpecialShipSkin(shipId) {
  const skin = skinData?.categories?.ship?.find((entry) => entry.id === shipId);
  if (!account || !SPECIAL_SHIP_ABILITIES[shipId] || !skin ||
    !hasSkinAccess(account, shipId)) {
    showToast(t("shipSkillSpecialLocked"));
    return;
  }
  if (shipId === "ship-special-ice" && upgradeValue("hull") <= 4) {
    showToast(t("iceHullRequirement"));
    return;
  }
  try {
    persistAccount({
      ...account,
      equippedSkins: { ...account.equippedSkins, ship: shipId }
    });
    selectedShipSkillSkin = shipId;
    if (shipSkillOnlyView) renderShipSkills();
    else renderUpgrades();
    renderSkins();
    showToast(t("shipSkillSpecialEquipped"));
  } catch (error) {
    showToast(error.message);
  }
}

function equipLastBreath(shipId) {
  const skin = eligibleShipSkillSkins().find((entry) => entry.id === shipId);
  if (!account || !account.badges?.["last-warrior"]) {
    showToast(t("shipSkillUnavailable"));
    return;
  }
  if (!skin || !account.ownedSkins.includes(shipId)) {
    showToast(t("shipSkillSelectShip"));
    return;
  }
  try {
    persistAccount({
      ...account,
      shipSkills: { ...account.shipSkills, [shipId]: LAST_BREATH_SKILL_ID }
    });
    selectedShipSkillSkin = shipId;
    if (shipSkillOnlyView) renderShipSkills();
    else renderUpgrades();
    renderSkins();
  } catch (error) {
    showToast(error.message);
  }
}

function purchaseUpgrade(type) {
  if (!["damage", "hull", "shield"].includes(type)) return;
  const price = account?.nextUpgradePrices?.[type];
  if (!Number.isSafeInteger(price) || price <= 0) return;
  openSpendConfirmation({
    title: t("upgrade"),
    description: t("spendDescription"),
    currency: "coins",
    amount: price,
    onConfirm: () => completePurchaseUpgrade(type)
  });
}

function completePurchaseUpgrade(type) {
  if (!account || !["damage", "hull", "shield"].includes(type)) return false;
  const level = account.upgrades[type];
  if (level >= MAX_UPGRADE_LEVEL) return false;
  const price = account.nextUpgradePrices[type];
  if (coins < price) {
    showToast(t("insufficientCoins"));
    return false;
  }
  const nextLevel = level + 1;
  const nextUpgradePrices = {
    ...account.nextUpgradePrices,
    [type]: nextLevel >= MAX_UPGRADE_LEVEL ? null : nextUpgradePrice(nextLevel)
  };
  try {
    let updatedAccount = {
      ...account,
      coins: account.coins - price,
      upgrades: { ...account.upgrades, [type]: nextLevel },
      nextUpgradePrices
    };
    updatedAccount = recordBadge(updatedAccount, "first-coin-purchase");
    persistAccount(updatedAccount);
    recordMissionMetric("coinsSpent", price);
    showToast(t("upgradePurchased"));
    return true;
  } catch (error) {
    showToast(error.message);
    return false;
  }
}

async function createEncryptedBackup(password) {
  if (await hashPassword(password, account.passwordSalt) !== account.passwordHash) throw new Error(t("invalidCredentials"));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveBackupKey(password, salt);
  const exportedAccount = { ...account };
  delete exportedAccount.passwordHash;
  delete exportedAccount.passwordSalt;
  const contents = JSON.stringify({ account: exportedAccount, missions: missionState });
  const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(contents));
  return {
    format: "neon-void-account-backup",
    version: 1,
    kdf: "PBKDF2-SHA-256",
    iterations: BACKUP_ITERATIONS,
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(new Uint8Array(encrypted))
  };
}

function validateImportedAccount(importedAccount) {
  if (!importedAccount || typeof importedAccount !== "object" ||
    typeof importedAccount.username !== "string" ||
    !/^[\p{L}\p{N}_-]{3,20}$/u.test(importedAccount.username) ||
    typeof importedAccount.playerId !== "string" || !importedAccount.playerId ||
    !Number.isSafeInteger(importedAccount.coins) || importedAccount.coins < 0 ||
    !Array.isArray(importedAccount.ownedSkins) ||
    !importedAccount.equippedSkins || typeof importedAccount.equippedSkins !== "object" ||
    !importedAccount.welcomeOffer || typeof importedAccount.welcomeOffer !== "object") {
    throw new Error(t("backupInvalid"));
  }
}

async function decryptBackup(file, password, username) {
  if (file.size > 2 * 1024 * 1024) throw new Error(t("backupInvalid"));
  let backup;
  try {
    backup = JSON.parse(await file.text());
  } catch {
    throw new Error(t("backupInvalid"));
  }
  if (backup?.format !== "neon-void-account-backup" || backup.version !== 1 ||
    backup.kdf !== "PBKDF2-SHA-256" || backup.iterations !== BACKUP_ITERATIONS) {
    throw new Error(t("backupInvalid"));
  }
  const salt = base64ToBytes(backup.salt);
  const iv = base64ToBytes(backup.iv);
  const ciphertext = base64ToBytes(backup.ciphertext);
  if (salt.length !== 16 || iv.length !== 12 || ciphertext.length < 17) throw new Error(t("backupInvalid"));
  const key = await deriveBackupKey(password, salt);
  let decrypted;
  try {
    decrypted = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ciphertext);
  } catch {
    throw new Error(t("backupInvalid"));
  }
  let payload;
  try {
    payload = JSON.parse(new TextDecoder().decode(decrypted));
  } catch {
    throw new Error(t("backupInvalid"));
  }
  const importedAccount = payload?.account;
  validateImportedAccount(importedAccount);
  const normalizedName = importedAccount.username.toLocaleLowerCase("pt-BR");
  if (normalizedName !== username.trim().toLocaleLowerCase("pt-BR")) throw new Error(t("backupInvalid"));
  const playerId = importedAccount.playerId;
  const importedMissions = payload.missions;
  if (!importedMissions || !Number.isSafeInteger(importedMissions.cycle) ||
    !importedMissions.progress || typeof importedMissions.progress !== "object" ||
    Array.isArray(importedMissions.progress)) throw new Error(t("backupInvalid"));
  const missionGoals = new Map(missionData.missionSets.flatMap((set) =>
    set.missions.map((mission) => [mission.id, mission.goal])
  ));
  const progress = Object.fromEntries(Object.entries(importedMissions.progress)
    .filter(([missionId, value]) => missionGoals.has(missionId) && Number.isFinite(value))
    .map(([missionId, value]) => [missionId, clamp(value, 0, missionGoals.get(missionId))]));
  const accountWithoutCredentials = { ...importedAccount, id: randomHex(16), normalizedName };
  const saltForLogin = randomHex(16);
  accountWithoutCredentials.passwordSalt = saltForLogin;
  accountWithoutCredentials.passwordHash = await hashPassword(password, saltForLogin);
  return {
    account: normalizeAccount(accountWithoutCredentials),
    missions: {
      cycle: Math.max(0, importedMissions.cycle),
      progress,
      expiresAt: Number.isFinite(importedMissions.expiresAt) ? importedMissions.expiresAt : null,
      rewardGranted: importedMissions.rewardGranted === true
    }
  };
}

function activateAccount(nextAccount) {
  try {
    localStorage.setItem(STORAGE_KEYS.activeAccount, nextAccount.id);
  } catch (error) {
    throw new Error(`${t("localStorageUnavailable")} ${error.message}`);
  }
  updateAccount(nextAccount);
  if (account.lastBreathCardGranted && nextAccount.lastBreathCardGranted !== true) {
    persistAccount(account);
  }
}

function createGuestAccount() {
  const guestId = randomHex(8).toUpperCase();
  return normalizeAccount({
    id: `guest-${guestId.toLowerCase()}`,
    guestMode: true,
    username: t("guestPlayer"),
    normalizedName: `guest-${guestId.toLowerCase()}`,
    playerId: `NV-GUEST-${guestId}`,
    coins: 0,
    diamonds: 0,
    moneyVoid: 0,
    ownedSkins: Object.values(defaultSkins),
    equippedSkins: { ...defaultSkins },
    upgrades: { damage: 1, hull: 1, shield: 1 },
    nextUpgradePrices: newUpgradePrices(),
    battlePass: {
      abilityCharges: 0,
      startingAbilityCharges: Object.fromEntries(STARTING_ABILITIES.map((ability) => [ability.id, 1]))
    },
    welcomeOffer: { available: true, purchased: false, expiresAt: Date.now() + 45 * 24 * 60 * 60 * 1000 },
    inbox: { messages: [], rewards: [] },
    createdAt: Date.now()
  });
}

function persistAccount(nextAccount) {
  if (isDevelopmentVersion()) {
    updateAccount(normalizeAccount(nextAccount), { ephemeral: true });
    return;
  }
  const accounts = readAccounts();
  const index = accounts.findIndex((entry) => entry.id === nextAccount.id);
  if (index < 0) throw new Error(t("invalidCredentials"));
  const boundedAccount = normalizeAccount(nextAccount);
  accounts[index] = boundedAccount;
  writeAccounts(accounts);
  updateAccount(boundedAccount);
  scheduleCloudSync();
}

function discardGuestAccountData(guestAccount, clearActiveAccount = true) {
  if (!isGuestAccount(guestAccount)) return;
  writeAccounts(readAccounts().filter((entry) => entry.id !== guestAccount.id));
  try {
    localStorage.removeItem(`${STORAGE_KEYS.missions}.${guestAccount.playerId}`);
    if (clearActiveAccount) localStorage.removeItem(STORAGE_KEYS.activeAccount);
  } catch (error) {
    throw new Error(`${t("localStorageUnavailable")} ${error.message}`);
  }
}

async function startGuestSession() {
  const button = $("#guest-account-button");
  if (!button || account) return;
  button.disabled = true;
  $("#auth-status").textContent = "";
  try {
    clearTimeout(cloudSyncTimer);
    if (adminSessionToken) {
      try {
        await endAdminSession();
      } catch (error) {
        showToast(error.message);
      }
    } else {
      clearAdminSession();
    }
    clearCloudSession();
    const guestAccount = createGuestAccount();
    writeAccounts([...readAccounts(), guestAccount]);
    activateAccount(guestAccount);
    setPlayButtonsDisabled(false);
    showScreen("home");
    showToast(t("guestStarted"));
  } catch (error) {
    $("#auth-status").textContent = error.message;
  } finally {
    button.disabled = false;
  }
}

function renderNeonAccounts() {
  const list = $("#account-switch-list");
  if (!list) return;
  list.innerHTML = readAccounts().map((savedAccount) => {
    const current = savedAccount.id === account?.id;
    const name = escapeHtml(savedAccount.username || savedAccount.normalizedName || t("anonymousPlayer"));
    const id = escapeHtml(savedAccount.playerId || savedAccount.cloudUid || savedAccount.id);
    return `<button class="account-switch-card${current ? " current" : ""}" type="button"
      data-switch-account="${escapeHtml(savedAccount.id)}"${current ? " disabled" : ""}>
      <span><strong>${name}</strong><small>${id}</small></span>
      <b>${escapeHtml(current ? t("currentAccount") : t("switchAccount"))}</b>
    </button>`;
  }).join("") || `<p class="section-copy">${escapeHtml(t("accountsHint"))}</p>`;
}

async function switchNeonAccount(accountId) {
  if (!accountId || accountId === account?.id) return;
  const savedAccount = readAccounts().find((entry) => entry.id === accountId);
  if (!savedAccount) return;
  const previousGuest = isGuestAccount() ? account : null;
  if (game.running || game.overlayMode === "paused") abandonRun();
  cancelAnimationFrame(game.animationId);
  game.running = false;
  game.overlayMode = null;
  $("#game-overlay").hidden = true;
  try {
    if (adminSessionToken) await endAdminSession();
    if (savedAccount.cloudUid) {
      if (!savedAccount.cloudRefreshToken) {
        throw new Error(t("switchAccountCloudUnavailable"));
      }
      cloudSession = {
        uid: savedAccount.cloudUid,
        idToken: savedAccount.cloudIdToken || null,
        refreshToken: savedAccount.cloudRefreshToken,
        expiresAt: savedAccount.cloudSessionExpiresAt || 0
      };
      localStorage.setItem(STORAGE_KEYS.cloudSession, JSON.stringify(cloudSession));
      const response = await refreshCloudSession();
      let restored = normalizeCloudAccount(
        response,
        savedAccount.email || "",
        savedAccount.passwordSalt,
        savedAccount.passwordHash
      );
      cacheCloudAccount(restored);
      if (restored.adminMode || restored.admEnabled) {
        const session = await startAdminSession(restored.cloudUid);
        if (!restored.admEnabled) {
          restored = normalizeAccount({
            ...restored,
            adminRole: session.role,
            adminMode: true
          });
        }
      }
      activateAccount(restored);
    } else {
      clearCloudSession();
      activateAccount(savedAccount);
    }
    if (previousGuest) discardGuestAccountData(previousGuest, false);
  } catch (error) {
    showToast(error.message);
    return;
  }
  showScreen("home");
  if (previousGuest) {
    window.location.reload();
    return;
  }
  showToast(t("switchAccountSuccess"));
}

async function addNeonAccount() {
  const wasGuest = isGuestAccount();
  if (adminSessionToken) {
    try {
      await endAdminSession();
    } catch (error) {
      showToast(error.message);
    }
  }
  if (wasGuest) {
    try {
      discardGuestAccountData(account);
    } catch (error) {
      showToast(error.message);
      return;
    }
  }
  if (account) {
    clearTimeout(cloudSyncTimer);
    clearCloudSession();
  }
  account = null;
  missionOwnerId = null;
  requireAuthentication();
  setAuthMode("login");
  $("#auth-status").textContent = t("addAccountHint");
  showScreen("home");
  if (wasGuest) window.location.reload();
}

function updateAccount(nextAccount, { ephemeral = false } = {}) {
  selectBattlePassCatalog();
  const normalizedAccount = evaluateAccountBadges(
    migrateLegacyInboxRewards(normalizeAccount(nextAccount))
  );
  const accountChanged = JSON.stringify(normalizedAccount) !== JSON.stringify(nextAccount);
  const accountEphemeral = ephemeral || isDevelopmentVersion();
  if (accountChanged && !accountEphemeral && !isDevelopmentVersion()) {
    try {
      const accounts = readAccounts();
      const index = accounts.findIndex((entry) => entry.id === nextAccount.id);
      if (index >= 0) {
        accounts[index] = normalizedAccount;
        writeAccounts(accounts);
      }
    } catch (error) {
      showToast(error.message);
    }
  }
  account = normalizedAccount;
  if (rankedFeaturesEnabled() && rankedLeagueData) integrateRankedCatalog();
  setPlayButtonsDisabled(false);
  if (friendsOwnerUid !== (account.cloudUid || null)) {
    friendsOwnerUid = account.cloudUid || null;
    friendsData = { friends: [], incoming: [], outgoing: [] };
    if (account.cloudUid) void loadFriends({ silent: true });
  }
  if (clansOwnerUid !== (account.cloudUid || null)) {
    clansOwnerUid = account.cloudUid || null;
    clanData = { clans: [], ownClan: null };
    activeClansTab = "discover";
    clanInitialViewPending = true;
    clanBattleSnapshot = null;
    clanAiMarketCache = { clanId: "", clans: [] };
    if (account.cloudUid) void loadClans({ silent: true });
  }
  $("#leaderboard-button").hidden = false;
  $("#vault-button").hidden = false;
  $("#vault-quick-button").hidden = false;
  $("#login-event-side-button").hidden = !$("#screen-home").classList.contains("active");
  $("#leaderboard-settings").hidden = false;
  $("#ranked-profile-privacy-setting").hidden = !rankedFeaturesEnabled();
  $("#leaderboard-region").value = account.region || "";
  $("#leaderboard-opt-in").checked = account.leaderboardOptIn === true;
  $("#ranked-profile-opt-in").checked = account.rankedProfileVisible === true;
  $("#battle-pass-collection-opt-in").checked = account.battlePassCollectionVisible !== false;
  $("#cloud-migration-row").hidden = Boolean(account.cloudUid) || isGuestAccount(account);
  $("#account-cloud-status").hidden = !account.cloudUid;
  $("#export-account-setting").hidden = isGuestAccount(account);
  $("#delete-account-setting").hidden = isGuestAccount(account);
  renderUsernameSettings();
  const migrationNotice = $("#cloud-migration-notice");
  migrationNotice.hidden = Boolean(account.cloudUid) || isGuestAccount(account);
  if (!account.cloudUid && account.migrationDeadlineAt) {
    migrationNotice.textContent = t("localMigrationCountdown").replace("{time}", formatDuration(
      Math.max(0, account.migrationDeadlineAt - Date.now())
    ));
  }
  if (missionOwnerId !== account.playerId) {
    const legacyProgress = missionOwnerId === null && !isGuestAccount(account)
      ? loadStored(STORAGE_KEYS.missions, null)
      : null;
    missionOwnerId = account.playerId;
    missionStorageKey = `${STORAGE_KEYS.missions}.${missionOwnerId}`;
    loadMissionState(account.missionState || legacyProgress);
    renderMissions();
    if (allMissionsComplete()) maybeStartMissionTimer();
  }
  coins = account.coins;
  diamonds = account.diamonds;
  moneyVoid = account.moneyVoid;
  ownedSkins = new Set(account.ownedSkins);
  selectedSkins = { ...defaultSkins, ...account.equippedSkins };
  document.body.classList.add("authenticated");
  $("#auth-gate").hidden = true;
  $("#logout-button").hidden = false;
  updateAdminPanelVisibility();
  $("#adm-quick-button").hidden = !account.admEnabled;
  $("#friends-quick-button").hidden = !account.cloudUid && !isGuestAccount(account);
  $("#clans-quick-button").hidden = (!account.cloudUid && !isGuestAccount(account)) || !clanFeaturesEnabled();
  $("#debug-toggle").hidden = !account.debugEnabled;
  if (!account.debugEnabled) {
    $("#debug-panel").hidden = true;
    $("#debug-toggle").setAttribute("aria-expanded", "false");
  }
  renderAdminDevTools();
  $("#player-id").textContent = account.playerId;
  $("#settings-player-id").textContent = account.playerId;
  $("#player-id").hidden = false;
  updateWallet();
  if (!$("#screen-vault").hidden) renderVault();
  renderAdmScreen();
  renderSkins();
  renderStore();
  renderMissions();
  renderDiamondPackages();
  renderInbox();
  renderAccuracyScreen();
  renderUpgrades();
  renderBadges();
  renderOwnProfile();
  renderBattlePass();
  updateBattlePassVisibility();
  renderLoginEvent();
  maybeShowReleaseNotes();
  renderAdminDevTools();
  if (accountChanged && !accountEphemeral && !isDevelopmentVersion()) scheduleCloudSync();
}

function requireAuthentication() {
  if (developmentModeActive) setDevelopmentMode(false);
  developmentAccountSnapshot = null;
  trainingRunPending = false;
  rankedRunPending = false;
  rankedRunActive = false;
  account = null;
  activeAdminProfileUid = null;
  activeAdminProfileBanned = false;
  $("#cloud-migration-row").hidden = true;
  $("#username-settings-row").hidden = true;
  setAuthMode("login");
  coins = 0;
  diamonds = 0;
  moneyVoid = 0;
  ownedSkins = new Set(Object.values(defaultSkins));
  selectedSkins = { ...defaultSkins };
  missionOwnerId = null;
  missionStorageKey = STORAGE_KEYS.missions;
  missionState = { cycle: 0, progress: {}, expiresAt: null, rewardGranted: false };
  verifiedProfileBadges = null;
  profileStatusKey = null;
  profileStatusMessage = null;
  profileBadgeSaveInProgress = false;
  document.body.classList.remove("authenticated");
  $("#auth-gate").hidden = false;
  if ($("#purchase-dialog").open) $("#purchase-dialog").close();
  $("#logout-button").hidden = true;
  $("#login-event-side-button").hidden = true;
  $("#admin-quick-button").hidden = true;
  $("#adm-quick-button").hidden = true;
  $("#admin-player-actions").hidden = true;
  $("#admin-dev-tools").hidden = true;
  $("#starting-skill-shortcut").hidden = !canAccessStartingSkillShortcut();
  $("#player-id").hidden = true;
  $("#player-id").textContent = "";
  $("#settings-player-id").textContent = "";
  $("#leaderboard-button").hidden = true;
  $("#leaderboard-settings").hidden = true;
  setPlayButtonsDisabled(true);
  updateWallet();
  updateInboxBadge();
}

function setAuthMode(mode) {
  const register = mode === "register";
  $("#login-form").hidden = register;
  $("#backup-import-form").hidden = register;
  $("#register-form").hidden = !register;
  $("#login-tab").setAttribute("aria-selected", String(!register));
  $("#register-tab").setAttribute("aria-selected", String(register));
  $("#auth-title").textContent = register ? t("register") : t("welcomeBack");
  $("#auth-status").textContent = "";
}

function coinsForScore(score) {
  return Math.floor(score / SCORE_PER_COIN_REWARD) * COINS_PER_REWARD;
}

let scoreAnimationId = 0;
let gameProgressLeaderboardEntries = null;
let gameProgressLeaderboardError = "";
let gameProgressLeaderboardRequestId = 0;

function renderScore(animate = true) {
  const scoreElement = $("#score-value");
  const scoreFill = $("#score-meter-fill");
  const displayedScore = Number(scoreElement.textContent) || 0;
  const meterProgress = (game.score % SCORE_PER_COIN_REWARD) / SCORE_PER_COIN_REWARD;
  scoreFill.style.width = `${meterProgress * 100}%`;
  scoreElement.setAttribute("aria-label", `${t("score")}: ${game.score}`);
  cancelAnimationFrame(scoreAnimationId);
  if (!animate || settings.quality === "minimum" || settings.scoreAnimation === "off") {
    scoreElement.textContent = String(game.score);
    $("#score-display").classList.remove("score-pop");
    return;
  }
  const start = performance.now();
  const duration = 420;
  const from = displayedScore;
  const to = game.score;
  $("#score-display").classList.remove("score-pop");
  requestAnimationFrame(() => $("#score-display").classList.add("score-pop"));
  const tick = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - (1 - progress) ** 3;
    scoreElement.textContent = String(Math.round(from + (to - from) * eased));
    if (progress < 1) scoreAnimationId = requestAnimationFrame(tick);
  };
  scoreAnimationId = requestAnimationFrame(tick);
}

function renderLives() {
  const lifeValue = game.lastBreathActive
    ? Math.max(0, Math.ceil(game.lastBreathRemaining / 10))
    : game.lives;
  const lastBreathCapacity = Math.ceil(lastBreathDurationSeconds() / 10);
  $("#lives-value").textContent = String(lifeValue);
  $("#life-bars").setAttribute("aria-label", `${lifeValue} ${t("lives").toLowerCase()}`);
  if (game.lastBreathActive) {
    $("#life-bars").dataset.lifeCount = String(lastBreathCapacity);
    $("#life-bars").replaceChildren(...Array.from({ length: lastBreathCapacity }, (_, index) => {
      const segment = document.createElement("i");
      segment.className = `life-segment last-breath-segment${index < lifeValue ? " active" : ""}`;
      segment.dataset.life = String(index + 1);
      return segment;
    }));
    return;
  }
  const maximumLives = maximumPlayerLives();
  $("#life-bars").dataset.lifeCount = String(maximumLives);
  $("#life-bars").replaceChildren(...Array.from({ length: maximumLives }, (_, index) => {
    const segment = document.createElement("i");
    const life = index + 1;
    const fill = Math.max(0, Math.min(1, game.lives - index));
    segment.className = `life-segment${fill === 1 ? " active" : fill > 0 ? " partial" : ""}`;
    segment.dataset.life = String(life);
    segment.style.setProperty("--life-color", `hsl(${Math.round(120 * (1 - (life - 1) / Math.max(1, maximumLives - 1)))} 85% 55%)`);
    if (fill > 0 && fill < 1) segment.style.setProperty("--life-fill", `${fill * 100}%`);
    return segment;
  }));
}

function maximumPlayerLives() {
  return upgradeValue("hull") + (selectedSkin("ship").livesBonus || 0) +
    (game.extraLivesUntil > game.elapsed ? 2 : 0) + modifierLevel("extra-life");
}

function renderBossHud() {
  const boss = game.boss;
  $("#boss-hud").hidden = !boss;
  if (!boss) {
    renderYetiEventHud();
    return;
  }
  const status = boss.phase === "vulnerable" ? t("bossVulnerable") : t("bossHealth");
  $("#boss-hud-label").textContent = `${status} · ${t(boss.nameKey)}`;
  $("#boss-health-fill").style.width = `${Math.max(0, boss.health / boss.maxHealth) * 100}%`;
  $("#boss-guardian-count").textContent = boss.guards.length
    ? `${t("guardians")}: ${boss.guards.length}`
    : "";
  $("#boss-hud").classList.toggle("boss-vulnerable", boss.phase === "vulnerable");
  renderYetiEventHud();
}

function selectedSpecialAbility() {
  return SPECIAL_SHIP_ABILITIES[selectedSkins.ship] || null;
}

function updateSpecialAbilityStatus() {
  const button = $("#special-ability-button");
  if (!button) return;
  const ability = selectedSpecialAbility();
  button.hidden = !ability || !game.running;
  if (!ability || button.hidden) return;

  const waitingForBosses = ability.id === "void" && game.bossesDefeated < 2;
  const readyAt = game.specialAbilityReadyAt;
  const remaining = waitingForBosses || !Number.isFinite(readyAt) ? 0 : Math.max(0, readyAt - game.elapsed);
  const ready = !waitingForBosses && remaining <= 0;
  const canPayLifeCost = game.lives > ability.cost;
  const progress = ready ? 100 : ability.id === "void" && waitingForBosses
    ? 0
    : Math.max(0, Math.min(100, 100 * (1 - remaining / ability.duration)));
  $("#special-ability-icon").textContent = ability.icon;
  button.style.setProperty("--ability-progress", `${progress}%`);
  button.style.setProperty("--ability-color", ability.color);
  button.classList.toggle("ready", ready && canPayLifeCost);
  button.disabled = !ready || !canPayLifeCost;
  button.title = waitingForBosses
    ? t("abilityWaitBoss")
    : ready
      ? canPayLifeCost ? t("abilityReady") : t("abilityNeedLives")
      : t("abilityCharging").replace("{seconds}", String(Math.ceil(remaining)));
  button.setAttribute("aria-label", button.title);
}

function showBossAlert(boss) {
  const alert = $("#boss-alert");
  alert.textContent = t("bossAlert").replace("{name}", t(boss.nameKey));
  alert.classList.toggle("boss-alert-minimum", settings.quality === "minimum");
  alert.hidden = false;
  alert.classList.remove("boss-alert-visible");
  requestAnimationFrame(() => alert.classList.add("boss-alert-visible"));
  clearTimeout(bossAlertTimeout);
  bossAlertTimeout = setTimeout(() => {
    alert.hidden = true;
    alert.classList.remove("boss-alert-visible");
  }, 3000);
}

function eventScoreLimit(event) {
  const maximum = event?.phases?.at(-1)?.scoreTargets?.at(-1);
  return Number.isSafeInteger(maximum) ? Math.min(maximum, MAX_GAME_SCORE) : MAX_GAME_SCORE;
}

function awardScore(points) {
  const event = game.eventId
    ? eventData.events.find((entry) => entry.id === game.eventId)
    : null;
  game.score = Math.min(game.score + points, MAX_GAME_SCORE, eventScoreLimit(event));
  renderScore();
  renderGameProgressCard();
}

function renderGameProgressCard() {
  const card = $("#game-progress-card");
  if (!card) return;
  card.hidden = true;
  if (game.trainingMode || game.finalized || rankedRunActive) return;

  const icon = $("#game-progress-icon");
  const label = $("#game-progress-label");
  const value = $("#game-progress-value");
  const copy = $("#game-progress-copy");

  if (game.eventId) {
    const event = eventData?.events.find((entry) => entry.id === game.eventId);
    if (!event) return;
    if (event.gameMode === "close-call") {
      icon.textContent = event.icon || "✦";
      if (isEventCompleted(event)) {
        label.textContent = localizedText(event.title);
        value.textContent = t("gameProgressEventComplete");
        copy.textContent = "";
      } else {
        label.textContent = t("closeCallSegment")
          .replace("{phase}", String(game.eventPhaseNumber))
          .replace("{segment}", String(game.closeCall?.segment || 1));
        const remaining = game.closeCall?.phaseState === "choice"
          ? game.closeCall.choiceRemaining
          : game.closeCall?.segmentRemaining;
        value.textContent = `${Math.max(0, Math.ceil(remaining || 0))}s`;
        copy.textContent = game.lastBreathActive
          ? t("lastBreathActive")
          : t("closeCallProgress")
            .replace("{completed}", String(account?.eventPhaseProgress?.[event.id] || 0))
            .replace("{total}", String(event.phases.length));
      }
      card.hidden = false;
      return;
    }
    const targets = (event.phases || []).flatMap((phase, index) =>
      (phase.scoreTargets || [])
        .filter(Number.isSafeInteger)
        .map((target) => ({ phase: phase.number || index + 1, target }))
    ).sort((left, right) => left.target - right.target);
    if (!targets.length) return;
    const finalTarget = targets[targets.length - 1].target;
    icon.textContent = event.id.includes("natal") ? "❄" : "✦";
    label.textContent = localizedText(event.title);
    if (game.score >= finalTarget) {
      value.textContent = t("gameProgressEventComplete");
      copy.textContent = "";
    } else {
      const nextTarget = targets.find((entry) => game.score < entry.target);
      if (!nextTarget) return;
      label.textContent = `${icon.textContent} ${t("gameProgressEventPhase").replace(
        "{phase}",
        String(nextTarget.phase)
      )}`;
      value.textContent = (nextTarget.target - game.score).toLocaleString(language);
      copy.textContent = t("gameProgressEventRemaining");
    }
    card.hidden = false;
    return;
  }

  icon.textContent = "👤";
  label.textContent = t("gameProgressRanking");
  if (gameProgressLeaderboardError) {
    value.textContent = t("gameProgressUnavailable").replace("{message}", gameProgressLeaderboardError);
    copy.textContent = "";
  } else if (!gameProgressLeaderboardEntries) {
    value.textContent = "…";
    copy.textContent = t("gameProgressLoading");
  } else {
    const nextPlayer = gameProgressLeaderboardEntries
      .filter((entry) => Number.isSafeInteger(entry.bestScore) &&
        entry.bestScore > game.score &&
        entry.username !== account?.username &&
        (!account?.cloudUid || entry.uid !== account.cloudUid))
      .sort((left, right) => left.bestScore - right.bestScore)[0];
    if (nextPlayer) {
      value.textContent = (nextPlayer.bestScore - game.score).toLocaleString(language);
      copy.textContent = t("gameProgressTarget").replace("{name}", nextPlayer.username);
    } else {
      value.textContent = t("gameProgressTopOne");
      copy.textContent = "";
    }
  }
  card.hidden = false;
}

async function loadGameProgressLeaderboard() {
  const requestId = ++gameProgressLeaderboardRequestId;
  gameProgressLeaderboardEntries = null;
  gameProgressLeaderboardError = "";
  renderGameProgressCard();
  try {
    let entries;
    if (activeCompetitionMode === "ai") {
      refreshAiCompetition();
      entries = getAiLeaderboardEntries();
    } else {
      const scope = activeLeaderboardScope;
      const url = `/api/leaderboard?mode=weekly&week=${encodeURIComponent(account.weeklyCompetition.weekId)}${
        scope === "state" ? `&scope=state&region=${encodeURIComponent(account.region || "")}` : ""
      }`;
      const response = await cloudRequest(url, { auth: false });
      entries = Array.isArray(response.players) ? response.players : [];
    }
    if (requestId !== gameProgressLeaderboardRequestId) return;
    gameProgressLeaderboardEntries = entries;
  } catch (error) {
    if (requestId !== gameProgressLeaderboardRequestId) return;
    gameProgressLeaderboardError = error instanceof Error ? error.message : String(error);
  }
  renderGameProgressCard();
}

function updateModifierOfferTimer() {
  const seconds = Math.max(0, Math.ceil((modifierOfferDeadline - Date.now()) / 1000));
  $("#modifier-offer-timer").textContent = t("modifierOfferTimer").replace("{seconds}", String(seconds));
  if (seconds === 0 && offeredModifiers.length) {
    chooseBossModifier(offeredModifiers[Math.floor(Math.random() * offeredModifiers.length)].id, true);
  }
}

function offerBossModifier() {
  if (game.modifierOfferActive) return;
  const options = [...RUN_MODIFIERS];
  for (let index = options.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [options[index], options[swapIndex]] = [options[swapIndex], options[index]];
  }
  offeredModifiers = options.slice(0, 3);
  const container = $("#modifier-offer-options");
  container.replaceChildren(...offeredModifiers.map((modifier) => {
    const button = document.createElement("button");
    button.className = "run-modifier-card";
    button.type = "button";
    button.dataset.runModifier = modifier.id;
    const title = document.createElement("strong");
    title.textContent = t(modifier.nameKey);
    const description = document.createElement("span");
    description.textContent = t(modifier.descriptionKey);
    button.append(title, description);
    return button;
  }));
  modifierOfferDeadline = Date.now() + MODIFIER_SELECTION_SECONDS * 1000;
  game.modifierOfferActive = true;
  game.running = false;
  game.overlayMode = "modifier";
  $("#game-overlay").hidden = false;
  $("#game-overlay-title").textContent = t("modifierOfferTitle");
  $("#game-overlay-copy").textContent = t("modifierOfferCopy");
  $("#run-summary").hidden = true;
  $("#pause-missions-wrap").hidden = true;
  $("#revive-offer").hidden = true;
  $("#modifier-offer").hidden = false;
  $("#overlay-actions").hidden = true;
  clearInterval(modifierOfferInterval);
  modifierOfferInterval = null;
  stopShipMotorAudio();
  updateSpecialAbilityStatus();
  cancelAnimationFrame(game.animationId);
  updateModifierOfferTimer();
  modifierOfferInterval = setInterval(updateModifierOfferTimer, 100);
}

function chooseBossModifier(modifierId, automatic = false) {
  if (!game.modifierOfferActive || !offeredModifiers.some((modifier) => modifier.id === modifierId)) return;
  const modifier = RUN_MODIFIERS.find((entry) => entry.id === modifierId);
  if (!modifier) return;
  game.activeModifiers.push(modifierId);
  if (modifierId === "extra-life") {
    game.lives += 1;
    renderLives();
  } else if (modifierId === "shield-battery") {
    restoreShield(SHIELD_PICKUP_HP);
    updatePowerupStatus();
  } else if (modifierId === "triple-burst") {
    game.tripleShotUntil = Math.min(
      game.elapsed + TRIPLE_SHOT_MAX_DURATION_SECONDS,
      Math.max(game.tripleShotUntil, game.elapsed) + 20
    );
    updatePowerupStatus();
  }
  game.modifierOfferActive = false;
  game.overlayMode = null;
  game.running = true;
  game.previousTime = 0;
  $("#game-overlay").hidden = true;
  $("#modifier-offer").hidden = true;
  $("#overlay-actions").hidden = false;
  clearInterval(modifierOfferInterval);
  modifierOfferInterval = null;
  offeredModifiers = [];
  updateSpecialAbilityStatus();
  updateShipMotorAudio();
  if (automatic) showToast(t("modifierOfferAuto"));
  game.animationId = requestAnimationFrame(gameFrame);
}

function renderCombo() {
  const display = $("#combo-display");
  if (!display) return;
  display.hidden = game.combo <= 0;
  if (game.combo > 0) {
    display.textContent = t("comboTimer")
      .replace("{count}", String(game.combo))
      .replace("{seconds}", String(Math.ceil(game.comboTimer)));
  }
}

function registerComboKill() {
  game.combo = Math.min(COMBO_MAXIMUM, game.combo + 1);
  game.comboTimer = comboTimeoutDuration();
  renderCombo();
  return game.combo;
}

function modifierLevel(id) {
  return (game.activeModifiers || []).filter((modifierId) => modifierId === id).length;
}

function modifierStacks(id) {
  return Math.min(3, modifierLevel(id));
}

function runCoinMultiplier() {
  return modifierLevel("lost-treasure") > 0 ? 2 : 1;
}

function comboTimeoutDuration() {
  const modifierBonus = modifierStacks("long-combo") * 2;
  const eventBonus = game.activeArenaEvent?.type === "combo-surge" ? 2 : 0;
  return COMBO_TIMEOUT_SECONDS + modifierBonus + eventBonus;
}

function keepComboAlive() {
  if (game.combo <= 0) return;
  game.comboTimer = comboTimeoutDuration();
  renderCombo();
}

function collectGamePowerUp(powerUp) {
  let toastKey = "";
  if (powerUp.type === "shield") {
    restoreShield(SHIELD_PICKUP_HP * upgradeValue("shield"));
    toastKey = "shieldActive";
  } else if (powerUp.type === "triple") {
    game.tripleShotUntil = Math.min(
      game.elapsed + TRIPLE_SHOT_MAX_DURATION_SECONDS,
      Math.max(game.tripleShotUntil, game.elapsed) + TRIPLE_SHOT_DURATION_SECONDS
    );
    toastKey = "tripleShot";
  } else if (powerUp.type === "regeneration") {
    const restored = Math.min(3, Math.max(0, maximumPlayerLives() - game.lives));
    game.lives += restored;
    renderLives();
    showToast(t("powerupHealingCollected").replace("{amount}", String(restored)));
  } else if (powerUp.type === "temporal-distortion") {
    game.temporalDistortionUntil = Math.min(
      game.elapsed + TEMPORAL_DISTORTION_DURATION_SECONDS,
      Math.max(game.temporalDistortionUntil, game.elapsed) + TEMPORAL_DISTORTION_DURATION_SECONDS
    );
    showToast(t("powerupTemporalCollected"));
  } else if (powerUp.type === "titanic") {
    game.titanicUntil = Math.min(
      game.elapsed + TITANIC_DURATION_SECONDS,
      Math.max(game.titanicUntil, game.elapsed) + TITANIC_DURATION_SECONDS
    );
    showToast(t("powerupTitanicCollected"));
  }
  updatePowerupStatus();
  playSound("success");
  if (toastKey) showToast(t(toastKey));
}

function bossDamageMultiplier() {
  return (1 - BOSS_DAMAGE_REDUCTION) * (1 + modifierStacks("boss-breaker") * 0.15);
}

function damageBoss(boss, damage) {
  if (!boss || game.boss !== boss) return;
  keepComboAlive();
  boss.health -= damage * bossDamageMultiplier();
  if (boss.health <= 0) finishBoss();
  else renderBossHud();
}

function chooseBossType(random = Math.random) {
  const totalWeight = BOSS_TYPES.reduce((total, bossType) => total + (bossType.weight || 1), 0);
  let choice = random() * totalWeight;
  for (const bossType of BOSS_TYPES) {
    choice -= bossType.weight || 1;
    if (choice < 0) return bossType;
  }
  return BOSS_TYPES[BOSS_TYPES.length - 1];
}

function scoreForEnemyKill() {
  const baseScore = game.x100Until > game.elapsed
    ? 300
    : Math.max(ENEMY_SCORE, Math.min(COMBO_MAXIMUM * 3, game.combo * 3));
  return Math.round(baseScore * (1 + modifierStacks("score-boost") * 0.2));
}

function awardEnemyKill() {
  registerComboKill();
  const points = scoreForEnemyKill();
  awardScore(points);
  if (gameUsesStandardRules()) {
    stageMissionMetric("kills", 1);
    stageMissionMetric("score", points);
  }
  return points;
}

function spawnBoss() {
  if (game.boss) return;
  const immediate = settings.quality === "minimum";
  const bossType = chooseBossType();
  const balanceConfig = balanceNeon01Config();
  const holidayEvent = game.eventId
    ? eventData.events.find((event) => event.id === game.eventId && event.gameMode === "christmas")
    : null;
  const eventBoss = bossType.id === "hexagon" ? holidayEvent : null;
  const guarded = bossType.id === "hexagon" && !eventBoss;
  game.boss = {
    ...bossType,
    attackInterval: bossType.attackInterval * BOSS_ATTACK_RATE_MULTIPLIER,
    balanceShotIndex: 0,
    x: canvas.width / 2,
    y: immediate ? 88 : -58,
    targetY: 88,
    nameKey: eventBoss ? "bossNameHoliday" : bossType.nameKey,
    maxHealth: balanceConfig.bossHealth,
    health: balanceConfig.bossHealth,
    phase: immediate ? (guarded ? "guarded" : "vulnerable") : "arriving",
    guards: [],
    motionElapsed: 0,
    shotElapsed: 0,
    eventBoss
  };
  game.bullets = [];
  game.shotElapsed = 0;
  if (immediate && guarded) createBossGuardians();
  renderBossHud();
  showBossAlert(game.boss);
  offerBossModifier();
}

function spawnYetiBoss(event) {
  const immediate = settings.quality === "minimum";
  const balanceConfig = balanceNeon01Config();
  game.boss = {
    id: "yeti",
    health: balanceConfig.bossHealth,
    maxHealth: balanceConfig.bossHealth,
    x: canvas.width / 2,
    y: immediate ? 88 : -58,
    targetY: 88,
    nameKey: "bossNameYeti",
    code: "YETI",
    color: "#e8f7ff",
    accentColor: event.arena.corBorda,
    attack: "yeti",
    attackInterval: event.yeti.calmAttackIntervalSeconds,
    phase: immediate ? "vulnerable" : "arriving",
    guards: [],
    motionElapsed: 0,
    shotElapsed: 0,
    balanceShotIndex: 0,
    kamikazeElapsed: 0,
    enragedElapsed: 0,
    enraged: false,
    yeti: true
  };
  game.bullets = [];
  game.enemyBullets = [];
  game.shotElapsed = 0;
  renderBossHud();
  renderYetiEventHud();
  showBossAlert(game.boss);
  offerBossModifier();
}

function enemySpeedAt(baseSpeed, acceleration = 0) {
  return Math.min(MAX_ENEMY_SPEED, baseSpeed + game.elapsed * acceleration);
}

function updateYetiHorde(delta) {
  const event = eventData.events.find((entry) => entry.id === YETI_EVENT_ID);
  const phase = event?.phases[game.eventPhaseNumber - 1];
  if (!phase) return;
  if (game.yetiDifficultyIndex >= 3) {
    if (!game.boss) spawnYetiBoss(event);
    return;
  }
  const difficulty = ["easy", "medium", "hard"][game.yetiDifficultyIndex];
  const target = phase.hordes[difficulty];
  if (game.yetiEnemiesDefeated >= target && game.enemies.length === 0) {
    game.yetiDifficultyIndex += 1;
    game.yetiEnemiesDefeated = 0;
    game.yetiSpawnElapsed = 0;
    renderYetiEventHud();
    if (game.yetiDifficultyIndex >= 3) spawnYetiBoss(event);
    return;
  }
  if (game.yetiEnemiesDefeated + game.enemies.length >= target) return;
  game.yetiSpawnElapsed += delta;
  if (game.yetiSpawnElapsed < YETI_HORDE_SPAWN_INTERVAL_SECONDS) return;
  game.yetiSpawnElapsed %= YETI_HORDE_SPAWN_INTERVAL_SECONDS;
  game.enemies.push({
    x: 18 + Math.random() * (canvas.width - 36),
    y: -18,
    speed: enemySpeedAt(70 + Math.random() * 65, 0.8),
    health: 1,
    type: "standard",
    state: "approaching",
    eventWaveEnemy: true
  });
}

function launchYetiKamikazeVolley(boss, count, fuseDuration) {
  for (let index = 0; index < count; index++) {
    const offset = (index - (count - 1) / 2) * 24;
    game.enemies.push({
      x: clamp(boss.x + offset, 18, canvas.width - 18),
      y: boss.y + 35,
      speed: enemySpeedAt(100 + game.eventPhaseNumber * 8),
      health: 2,
      type: "kamikaze",
      state: "approaching",
      fuseDuration,
      launchedByYeti: true
    });
  }
}

function updateYetiBoss(boss, delta) {
  const event = eventData.events.find((entry) => entry.id === YETI_EVENT_ID);
  const config = event?.yeti;
  const phase = event?.phases[game.eventPhaseNumber - 1];
  if (!config || !phase || boss.phase === "arriving") return;
  boss.x = canvas.width / 2 + Math.sin((boss.motionElapsed || game.elapsed) * 0.8) * 42;
  if (!boss.enraged && boss.health <= config.health * config.enrageHealthRatio) {
    boss.enraged = true;
    boss.shotElapsed = 0;
    boss.kamikazeElapsed = 0;
    boss.enragedElapsed = 0;
    boss.telegraph = null;
  }
  boss.kamikazeElapsed += delta;
  boss.shotElapsed += delta;
  if (boss.telegraph) {
    boss.telegraph.remaining = Math.max(0, boss.telegraph.remaining - delta);
    if (boss.telegraph.remaining <= 0) {
      const telegraph = boss.telegraph;
      const speed = (telegraph.attack === "yeti-laser" ? 440 : 125) * BOSS_PROJECTILE_SPEED_MULTIPLIER;
      const balance = balanceNeon01Config();
      const cycleIndex = (boss.balanceShotIndex || 0) % balance.homingCycle;
      const homing = cycleIndex < balance.homingCount;
      boss.balanceShotIndex = (boss.balanceShotIndex || 0) + 1;
      for (const spread of [-0.16, 0, 0.16]) {
        const angle = telegraph.angle + spread;
        game.enemyBullets.push({
          x: telegraph.x,
          y: telegraph.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: telegraph.color,
          shape: telegraph.attack === "yeti-laser" ? "laser" : "orb",
          damage: 3 + (homing ? balance.bossExtraDamage : 0),
          shieldDamage: 2 + (homing ? balance.bossExtraDamage : 0),
          homing,
          homingRate: homing ? 5.5 : 0
        });
      }
      if (telegraph.attack === "yeti-laser") playEventAudio(eventAudio.yetiLaser);
      boss.telegraph = null;
    }
  }
  if (boss.enraged) {
    const laserInterval = config.enragedLaserIntervalMs / 1000 * BOSS_ATTACK_RATE_MULTIPLIER;
    if (!boss.telegraph && boss.shotElapsed >= laserInterval) {
      boss.shotElapsed %= laserInterval;
      const startX = boss.x;
      const startY = boss.y + 34;
      boss.telegraph = {
        x: startX,
        y: startY,
        angle: Math.atan2(game.player.y - startY, game.player.x - startX),
        duration: BOSS_TELEGRAPH_SECONDS,
        remaining: BOSS_TELEGRAPH_SECONDS,
        attack: "yeti-laser",
        color: event.arena.corInimigo
      };
    }
    boss.enragedElapsed += delta;
    const kamikazeInterval = config.enragedKamikazeIntervalSeconds * BOSS_ATTACK_RATE_MULTIPLIER;
    if (boss.kamikazeElapsed >= kamikazeInterval) {
      boss.kamikazeElapsed %= kamikazeInterval;
      const fuseDuration = Math.max(
        config.minimumKamikazeFuseSeconds,
        config.enragedKamikazeFuseSeconds -
          Math.floor(boss.enragedElapsed) * config.enragedFuseDecayPerSecond
      );
      launchYetiKamikazeVolley(boss, phase.kamikazesPerEnragedVolley, fuseDuration);
    }
    return;
  }
  const calmAttackInterval = config.calmAttackIntervalSeconds * BOSS_ATTACK_RATE_MULTIPLIER;
  if (!boss.telegraph && boss.shotElapsed >= calmAttackInterval) {
    boss.shotElapsed %= calmAttackInterval;
    const startX = boss.x;
    const startY = boss.y + 34;
    boss.telegraph = {
      x: startX,
      y: startY,
      angle: Math.atan2(game.player.y - startY, game.player.x - startX),
      duration: BOSS_TELEGRAPH_SECONDS,
      remaining: BOSS_TELEGRAPH_SECONDS,
      attack: "yeti-calm",
      color: event.arena.corSecundaria
    };
  }
  const kamikazeInterval = config.calmKamikazeIntervalSeconds * BOSS_ATTACK_RATE_MULTIPLIER;
  if (boss.kamikazeElapsed >= kamikazeInterval) {
    boss.kamikazeElapsed %= kamikazeInterval;
    launchYetiKamikazeVolley(boss, phase.kamikazesPerCalmVolley, KAMIKAZE_FUSE_SECONDS);
  }
}

function createBossGuardians() {
  if (!game.boss) return;
  game.boss.phase = "guarded";
  game.boss.guards = [-70, 0, 70].map((offsetX, index) => ({
    offsetX,
    offsetY: index === 1 ? 108 : 64,
    phase: index * Math.PI * 2 / BOSS_GUARDIAN_COUNT,
    health: GUARDIAN_MAX_HEALTH,
    maxHealth: GUARDIAN_MAX_HEALTH
  }));
  renderBossHud();
}

function nextBossSpawnAt(defeatedAt) {
  return defeatedAt + BOSS_INTERVAL_SECONDS;
}

function finishBoss() {
  const eventBoss = game.boss?.eventBoss;
  const yetiBoss = game.boss?.yeti === true;
  game.boss = null;
  game.bossesDefeated += 1;
  if (modifierStacks("boss-repair") > 0) {
    const maximumLives = upgradeValue("hull") + (selectedSkin("ship").livesBonus || 0) +
      (game.extraLivesUntil > game.elapsed ? 2 : 0);
    game.lives = Math.min(maximumLives, game.lives + modifierStacks("boss-repair"));
    renderLives();
  }
  game.enemyBullets = [];
  game.nextBossAt = nextBossSpawnAt(game.elapsed);
  if (selectedSpecialAbility()?.id === "void" && game.bossesDefeated >= 2 &&
    !Number.isFinite(game.specialAbilityReadyAt)) {
    game.specialAbilityReadyAt = game.elapsed;
  }
  $("#boss-hud").hidden = true;
  if (yetiBoss) {
    game.yetiRunWon = true;
    $("#yeti-event-stage").hidden = true;
    showToast(t("eventYetiBossDefeated"));
    showGameOverlay("over");
  } else if (eventBoss) {
    awardScore(eventBoss.bossScoreBonus);
    showToast(t("eventBossDefeated"));
  } else {
    if (gameUsesStandardRules()) {
      try {
        persistAccount({ ...account, bossesDefeated: account.bossesDefeated + 1 });
        recordMissionMetric("bossDefeats", 1);
      } catch (error) {
        showToast(error.message);
      }
    }
    showToast(t("bossDefeated"));
  }
  updateSpecialAbilityStatus();
}

function handlePlayerDeath() {
  if (hasLastBreathEquipped() && !game.lastBreathUsed) {
    game.lives = 0;
    game.lastBreathUsed = true;
    game.lastBreathActive = true;
    game.lastBreathRemaining = lastBreathDurationSeconds();
    game.powerUps = [];
    $("#last-breath-overlay").hidden = false;
    $("#last-breath-overlay").style.opacity = "0.7";
    renderLives();
    updatePowerupStatus();
    renderCloseCallHud();
    return;
  }
  if (game.eventId === CLOSE_CALL_EVENT_ID) {
    game.closeCallFailed = true;
    game.powerUps = [];
    showGameOverlay("over");
    return;
  }
  showReviveOffer();
}

function restoreShield(amount) {
  game.shieldHp = Math.min(MAX_SHIELD_HP, Math.max(0, game.shieldHp) + amount);
}

function damagePlayer(damage = 1, { shieldDamage = 1 } = {}) {
  if (game.lastBreathActive) return;
  if (game.iceFrozenUntil > game.elapsed) return;
  if (game.invulnerableUntil > game.elapsed) return;
  if (game.damageCooldown > 0) return;
  if (game.titanicUntil > game.elapsed) {
    damage *= 0.5;
    shieldDamage *= 0.5;
  }
  game.damageCooldown = 0.65;
  playSound("hit");
  if (game.shieldHp > 0) {
    game.shieldHp = Math.max(0, game.shieldHp - shieldDamage);
    damage = 0;
  }
  if (damage > 0) {
    game.lives = Math.max(0, game.lives - damage);
    if (game.lives <= 0 && game.eventId === CLOSE_CALL_EVENT_ID &&
      game.closeCallRegenerationUntil > game.elapsed &&
      game.closeCallRegenerationReadyAt <= game.elapsed) {
      game.lives = 1;
      game.closeCallRegenerationReadyAt = game.elapsed + 10;
    }
    renderLives();
    if (game.lives <= 0) {
      playEventAudio(eventAudio.explosion);
      handlePlayerDeath();
    }
  }
  burst(game.player.x, game.player.y);
  updatePowerupStatus();
  updateSpecialAbilityStatus();
}

function useSpecialAbility() {
  const ability = selectedSpecialAbility();
  if (!game.running || !ability) return;
  if (ability.id === "void" && game.bossesDefeated < 2) {
    showToast(t("abilityWaitBoss"));
    return;
  }
  if (game.elapsed < game.specialAbilityReadyAt) {
    showToast(t("abilityNotReady"));
    return;
  }
  if (game.lives <= ability.cost) {
    showToast(t("abilityNeedLives"));
    return;
  }

  game.lives -= ability.cost;
  renderLives();
  game.specialAbilityReadyAt = game.elapsed +
    ability.duration * (1 - modifierStacks("quick-charge") * 0.15);
  if (ability.id === "flame") {
    game.abilityFlashUntil = game.elapsed + 0.18;
    if (game.boss) {
      game.boss.guards = [];
      game.boss.phase = "vulnerable";
      damageBoss(game.boss, game.boss.maxHealth * 0.75);
    } else {
      const defeated = game.enemies.splice(0, 100);
      game.kills += defeated.length;
      awardScore(defeated.length * ENEMY_SCORE);
      if (gameUsesStandardRules()) {
        stageMissionMetric("kills", defeated.length);
        stageMissionMetric("score", defeated.length * ENEMY_SCORE);
      }
      defeated.forEach((enemy) => burst(enemy.x, enemy.y));
    }
    showToast(t("abilityFireUsed"));
  } else if (ability.id === "ice") {
    game.iceFrozenUntil = game.elapsed + 50;
    game.enemyBullets = [];
    showToast(t("abilityIceUsed"));
  } else if (ability.id === "void") {
    game.invulnerableUntil = Math.max(game.invulnerableUntil, game.elapsed + 40);
    showToast(t("abilityVoidUsed"));
  } else {
    if (game.boss) {
      game.boss.guards = [];
      game.boss.phase = "vulnerable";
      damageBoss(game.boss, game.boss.maxHealth * 0.5);
    } else {
      const defeated = game.enemies.splice(0, 100);
      game.kills += defeated.length;
      awardScore(defeated.length * ENEMY_SCORE);
      if (gameUsesStandardRules()) {
        stageMissionMetric("kills", defeated.length);
        stageMissionMetric("score", defeated.length * ENEMY_SCORE);
      }
      defeated.forEach((enemy) => burst(enemy.x, enemy.y));
    }
    showToast(t("abilityExplosiveUsed"));
  }
  updatePowerupStatus();
  updateSpecialAbilityStatus();
}

function renderStore() {
  if (!storeData || !account) return;
  renderStartingSkillShop();
  renderSpecialLootBox();
  renderStarsDrop();
  renderGiantRoulette();
  renderCoinSkinShop();
  renderPassPresale();
  schedulePassPresaleRerender();
  $("#buy-luck-drop").textContent = t("buyLuckDrop")
    .replace("{amount}", storeData.luckDrop.priceCoins.toLocaleString(language));
  $("#buy-luck-drop").disabled = coins < storeData.luckDrop.priceCoins;
  const yearEndPack = storeData.yearEndPack;
  const yearEndAvailable = yearEndPackIsActive() &&
    !yearEndPack.items.every((item) => ownedSkins.has(item.skinId));
  const uncommonPack = storeData.uncommonPack;
  const uncommonPackItems = uncommonPack.items.filter((item) => !ownedSkins.has(item.skinId));
  const uncommonPackAvailable = uncommonPackItems.length > 0;
  const passPresaleAvailable = passPresaleIsActive() &&
    !hasPurchasedPassPresale(storeData.passPresale);
  $("#year-end-pack-card").hidden = !yearEndAvailable;
  $("#uncommon-pack-card").hidden = !uncommonPackAvailable;
  $("#store-empty").hidden = (account.welcomeOffer.available && !account.welcomeOffer.purchased) ||
    yearEndAvailable || uncommonPackAvailable || passPresaleAvailable;
  if (uncommonPackAvailable) {
    $("#uncommon-pack-lineup").replaceChildren(...uncommonPack.items.map((item) => {
      const skin = skinData.categories[item.category]?.find((entry) => entry.id === item.skinId);
      if (!skin) throw new Error(`Skin de pacote não encontrada: ${item.skinId}.`);
      const reward = document.createElement("div");
      reward.className = "year-end-pack-item";
      const visual = document.createElement("span");
      visual.className = skinVisualClass(skin);
      visual.style.setProperty("--skin-color", skin.color);
      visual.style.setProperty("--accent-color", skin.accentColor || skin.color);
      visual.setAttribute("aria-hidden", "true");
      const name = document.createElement("span");
      name.textContent = localizedText(skin.name);
      reward.append(visual, name);
      return reward;
    }));
    $("#buy-uncommon-pack").disabled = account.coins < uncommonPack.priceCoins;
    $("#buy-uncommon-pack").textContent =
      `${t("uncommonPackBuy")} · ${uncommonPack.priceCoins.toLocaleString(language)}`;
  }
  if (yearEndAvailable) {
    const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: "medium" });
    $("#year-end-pack-lineup").replaceChildren(...yearEndPack.items.map((item) => {
      const skin = skinData.categories[item.category]?.find((entry) => entry.id === item.skinId);
      if (!skin) throw new Error(`Skin de pacote não encontrada: ${item.skinId}.`);
      const reward = document.createElement("div");
      reward.className = "year-end-pack-item";
      const visual = document.createElement("span");
      visual.className = skinVisualClass(skin);
      visual.style.setProperty("--skin-color", skin.color);
      visual.style.setProperty("--accent-color", skin.accentColor || skin.color);
      if (item.skinId === "shield-new-era") {
        visual.dataset.inscription = language === "pt-BR" ? "NOVA ERA" : "NEW ERA";
      }
      visual.setAttribute("aria-hidden", "true");
      const name = document.createElement("span");
      name.textContent = localizedText(skin.name);
      reward.append(visual, name);
      return reward;
    }));
    $("#buy-year-end-pack").disabled = account.diamonds < yearEndPack.priceDiamonds;
    $("#buy-year-end-pack").textContent =
      `${t("yearEndPackBuy")} · ${yearEndPack.priceDiamonds.toLocaleString(language)} ${t("diamonds")}`;
    $("#year-end-pack-dates").textContent = `${dateFormat.format(timestamp(yearEndPack.startsAt))} – ${dateFormat.format(timestamp(yearEndPack.endsAt) - 1)}`;
  }
  const offer = account.welcomeOffer;
  const available = offer.available && !offer.purchased;
  $("#welcome-banner").hidden = !available;
  if (!available) {
    $("#offer-countdown").textContent = "";
    return;
  }
  const pack = storeData.welcomePackage;
  $("#package-title").textContent = localizedText(pack.title);
  $("#package-description").textContent = localizedText(pack.description);
  $("#package-price").textContent = pack.priceCoins.toLocaleString(language);
  $("#banner-rewards").replaceChildren(...pack.items.map((item) => {
    const skin = skinData.categories[item.category].find((entry) => entry.id === item.skinId);
    if (!skin) throw new Error(`Skin de pacote não encontrada: ${item.skinId}.`);
    const rarity = skinData.rarities[skin.rarity];
    const reward = document.createElement("div");
    reward.className = "banner-reward";
    const visual = document.createElement("span");
    visual.className = skinVisualClass(skin);
    visual.style.setProperty("--skin-color", skin.color);
    visual.setAttribute("aria-hidden", "true");
    const name = document.createElement("span");
    name.textContent = localizedText(skin.name);
    const rarityLabel = document.createElement("small");
    rarityLabel.style.setProperty("--rarity-color", rarity.color);
    rarityLabel.textContent = localizedText(rarity);
    reward.append(visual, name, rarityLabel);
    return reward;
  }));
  renderOfferCountdown();
}

function coinSkinPrice(category, skin) {
  const basePrice = storeData?.coinSkinBasePrices?.[category];
  const increasePercent = storeData?.coinSkinRarityIncreasePercent?.[skin.rarity];
  if (!Number.isSafeInteger(basePrice) || !Number.isFinite(increasePercent)) {
    throw new Error(`Preço de skin inválido: ${skin.id}.`);
  }
  return Math.round(basePrice * (1 + increasePercent / 100));
}

function renderCoinSkinShop() {
  const grid = $("#coin-skin-grid");
  if (!grid || !skinData || !account || !storeData) return;
  $$("[data-coin-skin-category]").forEach((tab) => {
    const selected = tab.dataset.coinSkinCategory === activeCoinSkinCategory;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  const skins = skinData.categories[activeCoinSkinCategory].filter((skin) => skin.coinShop === true);
  grid.replaceChildren(...skins.map((skin) => {
    const card = document.createElement("article");
    card.className = "coin-skin-card";
    const visual = document.createElement("span");
    visual.className = skinVisualClass(skin);
    visual.style.setProperty("--skin-color", skin.color);
    visual.style.setProperty("--accent-color", skin.accentColor || skin.color);
    visual.setAttribute("aria-hidden", "true");
    const name = document.createElement("strong");
    name.textContent = localizedText(skin.name);
    const rarity = document.createElement("small");
    rarity.textContent = localizedText(skinData.rarities[skin.rarity]);
    rarity.style.color = skinData.rarities[skin.rarity].color;
    const price = coinSkinPrice(activeCoinSkinCategory, skin);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "small-button";
    button.dataset.coinSkinId = skin.id;
    const owned = ownedSkins.has(skin.id);
    button.textContent = owned
      ? t("coinSkinOwned")
      : t("coinSkinBuy").replace("{amount}", price.toLocaleString(language));
    button.disabled = owned || coins < price;
    card.append(visual, name, rarity, button);
    return card;
  }));
}

function renderPassPresale() {
  const offer = storeData?.passPresale;
  const card = $("#pass-presale-card");
  if (!card || !offer || !account) return;
  const active = passPresaleIsActive() && !hasPurchasedPassPresale(offer);
  card.hidden = !active;
  if (!active) return;
  const passSkins = offer.skinIds.map((skinId) => findSkin(skinId));
  if (passSkins.some((skin) => !skin)) throw new Error("Os itens da pré-venda do Passe não foram encontrados.");
  const items = passSkins.map((skin) => {
    const item = document.createElement("span");
    item.className = "pass-presale-skin";
    const visual = document.createElement("i");
    visual.className = skinVisualClass(skin);
    visual.style.setProperty("--skin-color", skin.color);
    visual.style.setProperty("--accent-color", skin.accentColor || skin.color);
    const label = document.createElement("span");
    label.textContent = localizedText(skin.name);
    item.append(visual, label);
    return item;
  });
  const level = document.createElement("span");
  level.textContent = `${t("battlePassPremium")} · ${offer.level} níveis`;
  $("#pass-presale-lineup").replaceChildren(...items, level);
  $("#pass-presale-reward").textContent = t("passPresaleTempestReward");
  $("#buy-pass-presale").textContent =
    `${t("passPresaleTempestBuy")} · ${offer.priceDiamonds.toLocaleString(language)} ${t("diamonds")}`;
  $("#buy-pass-presale").disabled = account.diamonds < offer.priceDiamonds;
}

function hasPurchasedPassPresale(offer) {
  const seasonId = offer?.seasonId;
  const savedProgress = account?.battlePass?.seasonProgress?.[seasonId];
  return Boolean(account?.passPresalePurchases?.includes(seasonId) ||
    (account?.battlePass?.seasonId === seasonId && account.battlePass.premium) ||
    savedProgress?.premium === true);
}

function passPresaleIsActive(now = Date.now()) {
  const offer = storeData?.passPresale;
  return Boolean(offer && now >= timestamp(offer.startsAt) && now < timestamp(offer.endsAt));
}

function schedulePassPresaleRerender() {
  clearTimeout(passPresaleTimeout);
  const offer = storeData?.passPresale;
  if (!offer || !account) return;
  const now = Date.now();
  const nextBoundary = [timestamp(offer.startsAt), timestamp(offer.endsAt)]
    .find((boundary) => boundary > now);
  if (nextBoundary) {
    passPresaleTimeout = setTimeout(() => renderStore(), nextBoundary - now + 50);
  }
}

function openCoinSkinPurchase(skinId) {
  const skin = skinData.categories[activeCoinSkinCategory].find((entry) =>
    entry.id === skinId && entry.coinShop === true);
  if (!skin || !account || ownedSkins.has(skin.id)) return;
  const price = coinSkinPrice(activeCoinSkinCategory, skin);
  pendingCoinSkinId = skin.id;
  $("#coin-skin-purchase-title").textContent = localizedText(skin.name);
  $("#coin-skin-purchase-balance").textContent = formatCurrencyBalance(account.coins);
  $("#coin-skin-purchase-cost").textContent = `${price.toLocaleString(language)} ${t("coins")}`;
  $("#coin-skin-purchase-after").textContent =
    `${Math.max(0, account.coins - price).toLocaleString(language)} ${t("coins")}`;
  $("#coin-skin-purchase-error").textContent = account.coins < price ? t("insufficientCoins") : "";
  $("#confirm-coin-skin-purchase").disabled = account.coins < price;
  $("#coin-skin-purchase-dialog").showModal();
}

function purchaseCoinSkin() {
  const skin = skinData.categories[activeCoinSkinCategory].find((entry) =>
    entry.id === pendingCoinSkinId && entry.coinShop === true);
  const button = $("#confirm-coin-skin-purchase");
  if (!skin || !account) return;
  button.disabled = true;
  try {
    if (ownedSkins.has(skin.id)) throw new Error(t("coinSkinOwned"));
    const price = coinSkinPrice(activeCoinSkinCategory, skin);
    if (coins < price) throw new Error(t("insufficientCoins"));
    const nextAccount = recordBadge({
      ...account,
      coins: account.admEnabled ? ADM_BALANCE : account.coins - price,
      ownedSkins: [...account.ownedSkins, skin.id]
    }, "first-coin-purchase");
    persistAccount(nextAccount);
    recordMissionMetric("coinsSpent", price);
    pendingCoinSkinId = null;
    $("#coin-skin-purchase-dialog").close();
    renderStore();
  } catch (error) {
    $("#coin-skin-purchase-error").textContent = error.message || t("coinSkinPurchaseFailed");
    button.disabled = coins < coinSkinPrice(activeCoinSkinCategory, skin);
  }
}

function openPassPresalePurchase() {
  const offer = storeData?.passPresale;
  if (!offer || !account) return;
  if (!passPresaleIsActive()) {
    showToast(t("passPresaleUnavailable"));
    return;
  }
  if (hasPurchasedPassPresale(offer)) {
    showToast(t("passPresaleAlreadyPurchased"));
    return;
  }
  $("#pass-presale-purchase-balance").textContent = formatCurrencyBalance(account.diamonds);
  $("#pass-presale-purchase-cost").textContent = `${offer.priceDiamonds.toLocaleString(language)} ${t("diamonds")}`;
  $("#pass-presale-purchase-after").textContent =
    `${Math.max(0, account.diamonds - offer.priceDiamonds + offer.diamondReward).toLocaleString(language)} ${t("diamonds")}`;
  $("#pass-presale-purchase-error").textContent =
    account.diamonds < offer.priceDiamonds ? t("passPresaleInsufficient") : "";
  $("#confirm-pass-presale").disabled = account.diamonds < offer.priceDiamonds;
  $("#pass-presale-purchase-dialog").showModal();
}

function purchasePassPresale() {
  const offer = storeData?.passPresale;
  const button = $("#confirm-pass-presale");
  if (!offer || !account) return;
  button.disabled = true;
  $("#pass-presale-purchase-error").textContent = "";
  try {
    if (!passPresaleIsActive()) throw new Error(t("passPresaleUnavailable"));
    if (hasPurchasedPassPresale(offer)) throw new Error(t("passPresaleAlreadyPurchased"));
    if (account.diamonds < offer.priceDiamonds) throw new Error(t("passPresaleInsufficient"));
    const passCatalog = [originalBattlePassData, solarSystemBattlePassData]
      .find((entry) => entry?.seasonId === offer.seasonId);
    const skins = offer.skinIds.map((skinId) => findSkin(skinId));
    if (!passCatalog || skins.some((skin) => !skin)) {
      throw new Error("Os itens da pré-venda do Passe não foram encontrados.");
    }
    const level = Math.min(offer.level, passCatalog.levels.length);
    const savedProgress = account.battlePass.seasonProgress?.[offer.seasonId] || {};
    const rewardAccount = {
      ...account,
      diamonds: account.admEnabled
        ? ADM_BALANCE
        : account.diamonds - offer.priceDiamonds + offer.diamondReward,
      coins: account.admEnabled ? ADM_BALANCE : account.coins,
      ownedSkins: [...new Set([...account.ownedSkins, ...skins.map((skin) => skin.id)])],
      passPresalePurchased: true,
      passPresalePurchases: [...new Set([...account.passPresalePurchases, offer.seasonId])],
      battlePass: {
        ...account.battlePass,
        ...savedProgress,
        seasonId: offer.seasonId,
        level: Math.max(savedProgress.level || 1, level),
        tokens: 0,
        premium: true,
        freeClaimed: [...(savedProgress.freeClaimed || [])],
        premiumClaimed: [...(savedProgress.premiumClaimed || [])]
      }
    };
    let updated = grantBattlePassRewardsThrough(rewardAccount, "free", level, passCatalog);
    updated = grantBattlePassRewardsThrough(updated, "premium", level, passCatalog);
    const storedPassProgress = Object.fromEntries([
      "level", "tokens", "extraTokens", "premium", "freeClaimed", "premiumClaimed",
      "abilityCharges", "startingAbilityCharges", "treeLevel", "selectedTreeLevel",
      "lightsMode", "sunStage", "sunLevel", "sunShieldStage"
    ].filter((field) => Object.hasOwn(updated.battlePass, field))
      .map((field) => [field, updated.battlePass[field]]));
    updated.battlePass = account.battlePass.seasonId === offer.seasonId
      ? updated.battlePass
      : {
        ...account.battlePass,
        seasonProgress: {
          ...account.battlePass.seasonProgress,
          [offer.seasonId]: storedPassProgress
        }
      };
    updated = recordBadge(updated, "first-diamond-purchase");
    persistAccount(updated);
    $("#pass-presale-purchase-dialog").close();
    showPassUnlockAnimation();
    showToast(t("passPresalePurchased"));
    renderStore();
  } catch (error) {
    $("#pass-presale-purchase-error").textContent = error.message;
    button.disabled = account.diamonds < offer.priceDiamonds;
  }
}

function yearEndPackIsActive(now = Date.now()) {
  const pack = storeData?.yearEndPack;
  return Boolean(pack && now >= timestamp(pack.startsAt) && now < timestamp(pack.endsAt));
}

function vaultItemName(item) {
  if (item.type === "weekly-drop") {
    return t("vaultWeeklyDrop").replace("{week}", String(item.weekNumber || 1));
  }
  const keys = {
    "luck-drop": "vaultLuckDrop",
    "luck-day-drop": "vaultLuckDayDrop",
    "mission-drop": "vaultMissionDrop",
    "pass-drop": "vaultPassDrop",
    "special-box": "vaultSpecialBox",
    "welcome-pack": "vaultWelcomePack"
  };
  return t(keys[item.type]);
}

function vaultItemRarity(item) {
  if (item.type === "weekly-drop") {
    return item.rarity && skinData?.rarities[item.rarity]
      ? localizedText(skinData.rarities[item.rarity])
      : "";
  }
  if (item.type === "special-box" && skinData?.rarities.mythic) {
    return localizedText(skinData.rarities.mythic);
  }
  if (item.type === "welcome-pack") return t("vaultPackContents");
  if (item.type === "luck-day-drop") return t("loginEventKicker");
  return t("vaultUnknownRarity");
}

function createVaultPreviewCard({ skinId, rarity, text, symbol, odds }) {
  const card = document.createElement("article");
  card.className = "vault-preview-card";
  const visual = document.createElement("span");
  visual.className = "vault-preview-visual";
  const skin = skinId ? findSkin(skinId) : null;
  if (skin) {
    visual.className = skinVisualClass(skin);
    visual.style.setProperty("--skin-color", skin.color);
    visual.style.setProperty("--accent-color", skin.accentColor || skin.color);
  } else {
    visual.textContent = symbol || "◇";
  }
  const label = document.createElement("strong");
  label.textContent = skin
    ? t("vaultSkinPreview").replace("{name}", localizedText(skin.name))
    : text;
  card.style.setProperty("--vault-accent", skinData?.rarities[rarity]?.color || "var(--cyan)");
  const tier = document.createElement("small");
  tier.textContent = Number.isFinite(odds)
    ? t("vaultOddsPreview").replace("{odds}", odds.toLocaleString(language))
    : skinData?.rarities[rarity]
    ? localizedText(skinData.rarities[rarity])
    : "";
  card.append(visual, label, tier);
  return card;
}

function vaultPreviewCards(item) {
  const cards = [];
  if (!skinData) return cards;
  const addSkin = (skin, rarity = skin.rarity) => cards.push({
    skinId: skin.id,
    rarity,
    text: ""
  });
  const addCoins = (amount, rarity = "common") => cards.push({
    rarity,
    text: t("vaultCoinsPreview").replace("{amount}", amount.toLocaleString(language)),
    symbol: "N"
  });
  const addLoginRewardPreview = (reward) => cards.push({
    rarity: "common",
    text: t(reward.type === "diamonds" ? "vaultDiamondsPreview" : "vaultCoinsPreview")
      .replace("{amount}", reward.amount.toLocaleString(language)),
    symbol: reward.type === "diamonds" ? "◇" : "N",
    odds: reward.odds
  });
  if (item.type === "welcome-pack") {
    for (const reward of storeData?.welcomePackage.items || []) {
      const skin = findSkin(reward.skinId);
      if (skin) addSkin(skin);
    }
  } else if (item.type === "special-box") {
    for (const skinId of storeData?.specialLootBox.skinIds || []) {
      const skin = findSkin(skinId);
      if (skin) addSkin(skin, "mythic");
    }
    for (const reward of storeData?.specialLootBox.coinRewards || []) addCoins(reward.amount);
  } else if (item.type === "luck-day-drop") {
    for (const reward of storeData?.neonLoginEvent?.luckDayRewards || []) {
      addLoginRewardPreview(reward);
    }
  } else if (item.type === "mission-drop") {
    for (const amount of [1, 3, 5, 7]) {
      cards.push({
        rarity: "common",
        text: t("vaultChargesPreview").replace("{amount}", String(amount)),
        symbol: "✦"
      });
    }
    for (const reward of storeData?.missionLuckDrop.coinRewards || []) addCoins(reward.amount);
  } else if (item.type === "pass-drop") {
    for (const rarity of ["common", "uncommon", "rare", "epic", "legendary"]) {
      for (const skin of getBattlePassDropEligibleSkins(rarity)) addSkin(skin);
    }
    addCoins(battlePassData?.luckDrop.duplicateCoins || 500);
  } else {
    const rarities = item.type === "weekly-drop"
      ? [item.rarity || "common"]
      : ["common", "uncommon", "rare", "epic", "legendary"];
    for (const rarity of rarities) {
      const skins = getLuckDropEligibleSkins(rarity);
      for (const skin of skins) addSkin(skin);
      addCoins(storeData?.luckDrop.coinRewards[rarity] || 0, rarity);
    }
  }
  if (item.type !== "welcome-pack" && isVersion12BannerAvailable()) {
    for (const reward of storeData?.skillCardDrop?.rewards || []) {
      cards.push({
        rarity: "epic",
        text: skillCardRewardLabel(reward.amount),
        symbol: "▤",
        odds: skillCardBonusChance(reward)
      });
    }
  }
  return cards;
}

function renderVault() {
  const list = $("#vault-list");
  if (!list || !account) return;
  const items = normalizeVaultItems(account.vaultItems);
  const empty = $("#vault-empty");
  empty.hidden = items.length > 0;
  const selectedId = items.some((item) => item.id === selectedVaultItemId)
    ? selectedVaultItemId
    : items[0]?.id || null;
  selectedVaultItemId = selectedId;
  list.replaceChildren(...items.map((item) => {
    const button = document.createElement("button");
    button.className = "vault-item";
    button.type = "button";
    button.dataset.vaultItemId = item.id;
    button.setAttribute("aria-pressed", String(item.id === selectedId));
    const visual = document.createElement("span");
    visual.className = "vault-item-visual";
    visual.textContent = item.type === "welcome-pack" ? "★"
      : item.type === "special-box" ? "✦"
        : item.type === "luck-day-drop" ? "🎁" : "◇";
    if (item.rarity && skinData?.rarities[item.rarity]) {
      button.style.setProperty("--vault-accent", skinData.rarities[item.rarity].color);
    }
    const quantity = document.createElement("span");
    quantity.className = "vault-item-quantity";
    quantity.textContent = t("vaultItemCount").replace("{amount}", String(item.quantity));
    const copy = document.createElement("span");
    copy.className = "vault-item-copy";
    const name = document.createElement("strong");
    name.textContent = vaultItemName(item);
    const rarity = document.createElement("small");
    rarity.textContent = vaultItemRarity(item);
    copy.append(name, rarity);
    button.append(visual, quantity, copy);
    return button;
  }));
  const selected = items.find((item) => item.id === selectedId);
  const title = $("#vault-selected-title");
  const rarity = $("#vault-selected-rarity");
  const previews = $("#vault-preview-grid");
  const openButton = $("#open-vault-item");
  title.textContent = selected ? vaultItemName(selected) : "";
  rarity.textContent = selected ? vaultItemRarity(selected) : "";
  previews.replaceChildren(...(selected ? vaultPreviewCards(selected).map(createVaultPreviewCard) : []));
  openButton.disabled = !selected;
  openButton.dataset.vaultItemId = selected?.id || "";
}

function promptVaultAcquisition(item, quantity = 1) {
  if (!item) return;
  const acquisition = {
    itemId: item.id,
    quantity: Math.min(item.quantity, Math.max(1, quantity))
  };
  if ($("#vault-acquire-dialog").open) {
    vaultAcquisitionQueue.push(acquisition);
    return;
  }
  pendingVaultAcquisition = acquisition;
  showVaultAcquisitionPrompt(item, acquisition.quantity);
}

function showVaultAcquisitionPrompt(item, quantity = 1) {
  const itemName = quantity > 1
    ? `${vaultItemName(item)} ${t("vaultItemCount").replace("{amount}", String(quantity))}`
    : vaultItemName(item);
  $("#vault-acquire-copy").textContent = t("vaultAcquireCopy").replace("{item}", itemName);
  $("#vault-acquire-dialog").showModal();
}

function showNextVaultAcquisition() {
  if ($("#vault-acquire-dialog").open || !vaultAcquisitionQueue.length) return;
  const next = vaultAcquisitionQueue.shift();
  const item = normalizeVaultItems(account?.vaultItems).find((entry) => entry.id === next.itemId);
  if (!item) {
    showNextVaultAcquisition();
    return;
  }
  pendingVaultAcquisition = next;
  showVaultAcquisitionPrompt(item, next.quantity);
}

function showVaultResults(item, rewards) {
  $("#vault-results-title").textContent = vaultItemName(item);
  $("#vault-results").replaceChildren(...rewards.map(createSpecialLootResult));
  $("#vault-results-dialog").showModal();
}

function removeVaultQuantity(nextAccount, itemId, quantity) {
  const items = normalizeVaultItems(nextAccount.vaultItems)
    .map((item) => item.id === itemId ? { ...item, quantity: item.quantity - quantity } : item)
    .filter((item) => item.quantity > 0);
  return { ...nextAccount, vaultItems: items };
}

function rollSkillCardBonus(reward, chanceRoll, amountRoll) {
  const configured = storeData?.skillCardDrop;
  if (!isVersion12BannerAvailable() || !configured ||
    !Number.isFinite(configured.chance) || !Array.isArray(configured.rewards)) return reward;
  const randomPercent = (value) => Number.isFinite(value)
    ? value
    : crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * 100;
  if (randomPercent(chanceRoll) >= configured.chance) return reward;
  const roll = randomPercent(amountRoll);
  let cumulative = 0;
  const cardReward = configured.rewards.find((entry) => {
    cumulative += entry.odds;
    return roll < cumulative;
  });
  if (!cardReward || !Number.isSafeInteger(cardReward.amount) || cardReward.amount < 1 ||
    cardReward.amount > 100) {
    throw new Error("A tabela de cartas de habilidade está inválida.");
  }
  return { ...reward, bonusSkillCards: cardReward.amount };
}

function grantSkillCardBonus(nextAccount, amount) {
  if (amount === undefined) return nextAccount;
  if (!Number.isSafeInteger(amount) || amount < 1 || amount > 100 ||
    nextAccount.skillCards > MAX_CURRENCY_BALANCE - amount) {
    throw new Error(t("rewardBalanceError"));
  }
  return { ...nextAccount, skillCards: nextAccount.skillCards + amount };
}

function skillCardBonusChance(reward) {
  const drop = storeData?.skillCardDrop;
  return drop ? drop.chance * reward.odds / 100 : 0;
}

function skillCardRewardLabel(amount) {
  return t("skillCardOdds").replace("{amount}", String(amount));
}

function applyVaultReward(nextAccount, reward) {
  return grantSkillCardBonus(applyVaultRewardBase(nextAccount, reward), reward.bonusSkillCards);
}

function applyVaultRewardBase(nextAccount, reward) {
  if (reward.type === "coins") {
    return { ...nextAccount, coins: nextAccount.coins + reward.amount };
  }
  if (reward.type === "diamonds") {
    return { ...nextAccount, diamonds: nextAccount.diamonds + reward.amount };
  }
  if (reward.type === "charges") {
    const currentCharges = nextAccount.battlePass.startingAbilityCharges[reward.abilityId];
    const updatedCharges = currentCharges + reward.amount;
    if (!Number.isSafeInteger(updatedCharges)) throw new Error(t("rewardBalanceError"));
    return {
      ...nextAccount,
      battlePass: {
        ...nextAccount.battlePass,
        startingAbilityCharges: {
          ...nextAccount.battlePass.startingAbilityCharges,
          [reward.abilityId]: updatedCharges
        }
      }
    };
  }
  if (reward.type === "skin") {
    if (nextAccount.ownedSkins.includes(reward.skinId)) {
      return reward.fallbackCoins
        ? { ...nextAccount, coins: nextAccount.coins + reward.fallbackCoins }
        : nextAccount;
    }
    return { ...nextAccount, ownedSkins: [...nextAccount.ownedSkins, reward.skinId] };
  }
  throw new Error("Tipo de recompensa inválido no Cofre.");
}

function openVaultItem(itemId, requestedQuantity = 1) {
  if (!account || !Number.isSafeInteger(requestedQuantity) || requestedQuantity < 1) return;
  const item = normalizeVaultItems(account.vaultItems).find((entry) => entry.id === itemId);
  if (!item) return;
  const quantity = ["special-box", "luck-drop"].includes(item.type)
    ? Math.min(item.quantity, requestedQuantity)
    : item.type === "welcome-pack" ? 1 : 1;
  try {
    let updated = { ...account, ownedSkins: [...account.ownedSkins] };
    let rewards;
    if (item.type === "special-box") {
      const owned = new Set(updated.ownedSkins);
      rewards = Array.from({ length: quantity }, () =>
        rollSkillCardBonus(rollSpecialLootBoxReward(owned)));
      updated = {
        ...updated,
        ownedSkins: [...owned],
        luckDropsOpened: updated.luckDropsOpened + quantity
      };
      for (const reward of rewards) updated = applyVaultReward(updated, reward);
    } else if (item.type === "luck-drop" && quantity > 1) {
      const owned = new Set(updated.ownedSkins);
      rewards = Array.from({ length: quantity }, () =>
        rollSkillCardBonus(rollLuckDropReward(null, owned)));
      for (const reward of rewards) {
        if (reward.type === "skin") owned.add(reward.skinId);
        updated = applyVaultReward(updated, reward);
      }
      updated.luckDropsOpened += quantity;
    } else if (item.type === "welcome-pack") {
      rewards = (storeData?.welcomePackage.items || []).map((entry) => ({
        type: "skin",
        skinId: entry.skinId
      }));
      updated = {
        ...updated,
        ownedSkins: [...new Set([...updated.ownedSkins, ...rewards.map((reward) => reward.skinId)])]
      };
    } else {
      const reward = item.type === "mission-drop"
        ? rollMissionLuckDropReward()
        : item.type === "pass-drop"
          ? rollBattlePassDropReward()
          : item.type === "weekly-drop"
            ? rollLuckDropReward(item.rarity)
            : item.type === "luck-day-drop"
              ? rollLuckDayDropReward()
              : rollLuckDropReward();
      const rewardWithCardBonus = rollSkillCardBonus(reward);
      updated = applyVaultReward(updated, rewardWithCardBonus);
      if (item.type !== "luck-day-drop") updated.luckDropsOpened += 1;
      rewards = [rewardWithCardBonus];
    }
    if (!Number.isSafeInteger(updated.coins) || !Number.isSafeInteger(updated.diamonds) ||
      !Number.isSafeInteger(updated.luckDropsOpened)) {
      throw new Error(t("rewardBalanceError"));
    }
    updated = removeVaultQuantity(updated, item.id, quantity);
    persistAccount(updated);
    if (item.type === "luck-drop" && quantity > 1) {
      showVaultResults(item, rewards);
    } else if (item.type === "luck-drop" || item.type === "luck-day-drop" ||
      item.type === "mission-drop" || item.type === "pass-drop" || item.type === "weekly-drop") {
      const kind = item.type === "mission-drop" ? "mission"
        : item.type === "pass-drop" ? "pass"
          : item.type === "luck-day-drop" ? "login" : "store";
      $("#luck-drop-result-dialog").showModal();
      startLuckDropSpin(rewards[0], kind);
    } else {
      showVaultResults(item, rewards);
    }
  } catch (error) {
    showToast(error.message);
    showNextVaultAcquisition();
  }
}

function specialBoxIsActive() {
  const box = storeData?.specialLootBox;
  return Boolean(box && Date.now() >= Date.parse(box.startsAt) && Date.now() < Date.parse(box.endsAt));
}

function renderSpecialLootBox() {
  const box = storeData?.specialLootBox;
  const lineup = $("#special-skin-lineup");
  if (!box || !lineup || !skinData) return;
  lineup.replaceChildren(...box.skinIds.map((skinId) => {
    const skin = findSkin(skinId);
    if (!skin) throw new Error(`Skin Mítica não encontrada: ${skinId}.`);
    const card = document.createElement("div");
    card.className = "special-skin-card";
    const visual = document.createElement("span");
    visual.className = skinVisualClass(skin);
    visual.style.setProperty("--skin-color", skin.color);
    visual.style.setProperty("--accent-color", skin.accentColor || skin.color);
    visual.setAttribute("aria-hidden", "true");
    const name = document.createElement("strong");
    name.textContent = localizedText(skin.name);
    const rarity = document.createElement("small");
    rarity.textContent = localizedText(skinData.rarities.mythic);
    card.append(visual, name, rarity);
    return card;
  }));
  $("#special-box-dates").textContent = t("specialBoxDates");
  const active = specialBoxIsActive();
  $("#special-box-card").hidden = !active;
  const quantityInput = $("#special-box-quantity");
  quantityInput.max = String(box.multiSpinMax);
  const quantity = Number(quantityInput.value);
  const price = box.priceDiamonds * quantity;
  $("#special-box-quantity-value").textContent = String(quantity);
  $("#buy-special-box-quantity").textContent = t("specialBoxSpinTotal")
    .replace("{quantity}", String(quantity))
    .replace("{amount}", price.toLocaleString(language));
  $("#buy-special-box-quantity").disabled = !account || !active || account.diamonds < price;
  $("#buy-special-box-quantity").title = !active ? t("specialBoxUnavailable") : "";
  $("#special-box-status").textContent = active ? "" : t("specialBoxUnavailable");
}

function renderStarsDrop() {
  const drop = storeData?.starsDrop;
  const input = $("#stars-drop-quantity");
  if (!drop || !input) return;
  $("#stars-drop-card").hidden = !starsDropIsActive();
  $("#stars-drop-card .banner-kicker").textContent = t("starsDropDates");
  input.max = String(drop.multiSpinMax);
  input.value = String(Math.min(Number(input.value), drop.multiSpinMax));
  updateStarsDropQuantity();
}

function starsDropIsActive(now = Date.now()) {
  const drop = storeData?.starsDrop;
  const startsAt = Date.parse(drop?.startsAt);
  const endsAt = Date.parse(drop?.endsAt);
  return Number.isFinite(startsAt) && Number.isFinite(endsAt) &&
    now >= startsAt && now < endsAt;
}

function updateStarsDropQuantity() {
  const drop = storeData?.starsDrop;
  const input = $("#stars-drop-quantity");
  if (!drop || !input) return;
  const quantity = Number(input.value);
  const price = drop.priceDiamonds * quantity;
  const active = starsDropIsActive();
  $("#stars-drop-quantity-value").textContent = String(quantity);
  $("#buy-stars-drop").textContent = t("starsDropSpinTotal")
    .replace("{quantity}", String(quantity))
    .replace("{amount}", price.toLocaleString(language));
  $("#buy-stars-drop").disabled = !account || !active || diamonds < price;
  $("#stars-drop-status").textContent = active
    ? ""
    : Date.now() < Date.parse(drop.startsAt)
      ? t("starsDropUnavailable")
      : t("starsDropEnded");
}

function giantRouletteIsActive(now = Date.now()) {
  const roulette = storeData?.giantRoulette;
  const startsAt = Date.parse(roulette?.startsAt);
  const endsAt = Date.parse(roulette?.endsAt);
  return Number.isFinite(startsAt) && Number.isFinite(endsAt) &&
    now >= startsAt && now < endsAt;
}

function giantRoulettePayment(quantity, roulette, player, useTickets = player.giantRouletteTickets >= quantity) {
  const usesTickets = useTickets && player.giantRouletteTickets >= quantity;
  return {
    usesTickets,
    currency: usesTickets ? "tickets" : "diamonds",
    balance: usesTickets ? player.giantRouletteTickets : player.diamonds,
    cost: usesTickets ? quantity : roulette.priceDiamonds * quantity
  };
}

function renderGiantRoulette() {
  const roulette = storeData?.giantRoulette;
  const card = $("#giant-roulette-card");
  if (!roulette || !card || !account) return;
  const active = giantRouletteIsActive();
  const tickets = account.giantRouletteTickets || 0;
  card.hidden = !active;
  $("#giant-roulette-tickets").textContent = t("giantRouletteTickets").replace(
    "{amount}", tickets.toLocaleString(language)
  );
  const lineup = roulette.rewards.filter((reward) =>
    reward.type === "skin-set" || reward.type === "profile-frame");
  $("#giant-roulette-lineup").replaceChildren(...lineup.map((reward) => {
    const item = document.createElement("article");
    const isSet = reward.type === "skin-set";
    const skin = isSet ? findSkin(reward.skinIds[0]) : null;
    const isOwned = isSet
      ? reward.skinIds.every((skinId) => ownedSkins.has(skinId))
      : account.ownedProfileFrames.includes(reward.frameId);
    item.className = `giant-roulette-reward${isOwned ? " owned" : ""}`;
    const visual = document.createElement("span");
    if (skin) {
      visual.className = skinVisualClass(skin);
      visual.style.setProperty("--skin-color", skin.color);
      visual.style.setProperty("--accent-color", skin.accentColor || skin.color);
    } else {
      const frame = profileFrameData?.frames.find((entry) => entry.id === reward.frameId);
      visual.className = "giant-roulette-frame-visual";
      if (frame?.dataUri) visual.style.backgroundImage = `url("${frame.dataUri}")`;
    }
    const name = document.createElement("strong");
    name.textContent = localizedText(reward.name);
    const odds = document.createElement("small");
    odds.textContent = `${reward.odds}%`;
    item.append(visual, name, odds);
    return item;
  }));
  for (const [quantity, buttonId] of [[1, "giant-roulette-spin-one"], [10, "giant-roulette-spin-ten"]]) {
    const button = $(`#${buttonId}`);
    const payment = giantRoulettePayment(quantity, roulette, account);
    const cost = payment.usesTickets
      ? t("giantRouletteTicketCost").replace("{amount}", String(payment.cost))
      : `${payment.cost.toLocaleString(language)} ${t("diamonds")}`;
    button.textContent = t(quantity === 1 ? "giantRouletteSpinOne" : "giantRouletteSpinTen")
      .replace("{cost}", cost);
    button.disabled = !active || (!payment.usesTickets && !account.admEnabled && account.diamonds < payment.cost);
  }
  $("#giant-roulette-status").textContent = active
    ? ""
    : Date.now() < Date.parse(roulette.startsAt)
      ? t("giantRouletteBefore")
      : t("giantRouletteEnded");
}

function renderGiantRouletteWheel(roulette) {
  const wheel = $("#giant-roulette-wheel");
  const segments = giantRouletteWheelSegments(roulette);
  const center = 200;
  const radius = 188;
  const totalOdds = segments.reduce((total, segment) => total + segment.odds, 0);
  let cumulativeOdds = 0;
  const nodes = [];
  const svgNamespace = "http://www.w3.org/2000/svg";
  const palette = ["#ff2b9d", "#27dfff", "#50f58a", "#8b5cf6", "#f97316", "#14b8a6", "#fbbf24"];

  nodes.push(document.createElementNS(svgNamespace, "title"));
  nodes[0].textContent = localizedText(roulette.title);
  for (const [index, segment] of segments.entries()) {
    const startAngle = -90 + cumulativeOdds / totalOdds * 360;
    cumulativeOdds += segment.odds;
    const endAngle = -90 + cumulativeOdds / totalOdds * 360;
    const startRadians = startAngle * Math.PI / 180;
    const endRadians = endAngle * Math.PI / 180;
    const startX = center + radius * Math.cos(startRadians);
    const startY = center + radius * Math.sin(startRadians);
    const endX = center + radius * Math.cos(endRadians);
    const endY = center + radius * Math.sin(endRadians);
    const path = document.createElementNS(svgNamespace, "path");
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;
    path.setAttribute("d", `M ${center} ${center} L ${startX} ${startY} A ${radius} ${radius} 0 ${largeArc} 1 ${endX} ${endY} Z`);
    path.setAttribute("fill", palette[index % palette.length]);
    path.setAttribute("stroke", "#140b20");
    path.setAttribute("stroke-width", "1.5");
    path.dataset.segmentIndex = String(index);
    nodes.push(path);

    if (segment.odds >= 3) {
      const midpoint = (startAngle + endAngle) / 2;
      const label = document.createElementNS(svgNamespace, "text");
      const radialPosition = midpoint * Math.PI / 180;
      const labelRadius = segment.odds >= 6 ? 130 : 145;
      let text = segment.type === "skin-set"
        ? localizedText(segment.name).replace(/^Pop-Star\s+/i, "")
        : segment.type === "profile-frame"
          ? localizedText(segment.name)
          : segment.type === "ticket"
            ? `T${segment.amount}`
            : segment.amount.toLocaleString(language);
      if (text.length > 12) text = `${text.slice(0, 11)}…`;
      label.setAttribute("x", String(center + Math.cos(radialPosition) * labelRadius));
      label.setAttribute("y", String(center + Math.sin(radialPosition) * labelRadius));
      label.setAttribute("fill", "#ffffff");
      label.setAttribute("font-size", "9");
      label.setAttribute("font-weight", "700");
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("dominant-baseline", "middle");
      label.setAttribute("paint-order", "stroke");
      label.setAttribute("stroke", "rgba(12, 7, 20, .9)");
      label.setAttribute("stroke-width", "2");
      label.textContent = text;
      nodes.push(label);
    }
  }
  wheel.replaceChildren(...nodes);
}

function spinGiantRouletteWheel(segmentIndex, roulette) {
  const wheel = $("#giant-roulette-wheel");
  const segments = giantRouletteWheelSegments(roulette);
  const targetRotation = giantRouletteTargetRotation(segmentIndex, segments, giantRouletteRotation);
  return new Promise((resolve) => {
    let completed = false;
    const finish = () => {
      if (completed) return;
      completed = true;
      clearTimeout(timeoutId);
      wheel.removeEventListener("transitionend", onTransitionEnd);
      giantRouletteRotation = targetRotation;
      resolve();
    };
    const onTransitionEnd = (event) => {
      if (event.target === wheel && event.propertyName === "transform") finish();
    };
    const timeoutId = setTimeout(finish, 3200);
    wheel.addEventListener("transitionend", onTransitionEnd);
    wheel.style.transform = `rotate(${targetRotation}deg)`;
  });
}

function updateSpecialLootQuantity() {
  const input = $("#special-box-quantity");
  const quantity = Number(input.value);
  const price = storeData.specialLootBox.priceDiamonds * quantity;
  $("#special-box-quantity-value").textContent = String(quantity);
  $("#buy-special-box-quantity").textContent = t("specialBoxSpinTotal")
    .replace("{quantity}", String(quantity))
    .replace("{amount}", price.toLocaleString(language));
  $("#buy-special-box-quantity").disabled = !account || account.diamonds < price || !specialBoxIsActive();
}

const STARTING_ABILITY_PRICES = { "extra-lives": 500, shield: 400, triple: 300, x100: 1200 };

function renderStartingSkillShop() {
  const list = $("#starting-skill-shop-list");
  if (!list || !account) return;
  list.replaceChildren(...STARTING_ABILITIES.map((ability) => {
    const card = document.createElement("article");
    card.className = "starting-skill-shop-card";
    const title = document.createElement("strong");
    title.textContent = t(ability.title);
    const stock = document.createElement("span");
    stock.textContent = t("startingSkillChargeStatus")
      .replace("{amount}", String(account.battlePass.startingAbilityCharges[ability.id]));
    const actions = document.createElement("div");
    actions.className = "starting-skill-shop-actions";
    for (const quantity of [1, 10]) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = quantity === 10 ? "small-button gold-button" : "small-button";
      button.dataset.purchaseStartingSkill = ability.id;
      button.dataset.quantity = String(quantity);
      button.textContent = `${t(quantity === 1 ? "buyOneCharge" : "buyTenCharges")} · ${(STARTING_ABILITY_PRICES[ability.id] * quantity).toLocaleString(language)}`;
      button.disabled = account.coins < STARTING_ABILITY_PRICES[ability.id] * quantity;
      actions.append(button);
    }
    card.append(title, stock, actions);
    return card;
  }));
}

function purchaseStartingAbility(abilityId, quantity) {
  const ability = STARTING_ABILITIES.find((entry) => entry.id === abilityId);
  if (!account || !ability || ![1, 10].includes(quantity)) return;
  const price = STARTING_ABILITY_PRICES[abilityId] * quantity;
  openSpendConfirmation({
    title: t(ability.title),
    description: t("spendDescription"),
    currency: "coins",
    amount: price,
    onConfirm: () => completePurchaseStartingAbility(abilityId, quantity)
  });
}

function completePurchaseStartingAbility(abilityId, quantity) {
  const ability = STARTING_ABILITIES.find((entry) => entry.id === abilityId);
  if (!account || !ability || ![1, 10].includes(quantity)) return false;
  const price = STARTING_ABILITY_PRICES[abilityId] * quantity;
  if (account.coins < price) {
    showToast(t("insufficientCoins"));
    return false;
  }
  try {
    let updatedAccount = {
      ...account,
      coins: account.coins - price,
      battlePass: {
        ...account.battlePass,
        startingAbilityCharges: {
          ...account.battlePass.startingAbilityCharges,
          [abilityId]: account.battlePass.startingAbilityCharges[abilityId] + quantity
        }
      },
      startingAbilityTenPacks: quantity === 10
        ? { ...account.startingAbilityTenPacks, [abilityId]: account.startingAbilityTenPacks[abilityId] + 1 }
        : account.startingAbilityTenPacks
    };
    if (STARTING_ABILITIES.every((entry) => updatedAccount.startingAbilityTenPacks[entry.id] > 0)) {
      updatedAccount = recordBadge(updatedAccount, "fartura");
    }
    persistAccount(updatedAccount);
    recordMissionMetric("coinsSpent", price);
    showToast(t("chargesPurchased")
      .replace("{amount}", String(quantity))
      .replace("{ability}", t(ability.title)));
    return true;
  } catch (error) {
    showToast(error.message);
    return false;
  }
}

function localizedText(value) {
  if (typeof value === "string") return value;
  return value?.[language] || value?.["pt-BR"] || "";
}

function updateInboxBadge() {
  const count = account
    ? account.inbox.messages.filter((message) => !message.read).length +
    account.inbox.rewards.filter((reward) =>
      ["promo-code", "admin", "friend-gift"].includes(reward.source) && !reward.claimed
    ).length +
    friendsData.incoming.length
    : 0;
  const badge = $("#home-inbox-count");
  badge.textContent = count > 99 ? "99+" : String(count);
  badge.hidden = count === 0;
}

function updateEventBadge() {
  const count = eventData?.events.filter((event) =>
    (account?.adminMode || event.startsAt <= Date.now()) && event.endsAt > Date.now()
  ).length || 0;
  const badge = $("#home-event-count");
  badge.textContent = count > 99 ? "99+" : String(count);
  badge.hidden = count === 0;
}

function isEventCompleted(event, accountData = account) {
  if (!event || !accountData || !event.phases?.length) return false;
  if (["yeti-arena", "close-call"].includes(event.gameMode)) {
    return (accountData.eventPhaseProgress?.[event.id] || 0) >= event.phases.length;
  }
  const finalTarget = event.phases.at(-1)?.scoreTargets?.at(-1);
  return Number.isSafeInteger(finalTarget) &&
    (accountData.eventProgress?.[event.id] || 0) >= finalTarget;
}

function drawEventGalaxy(canvas, galaxy) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width, height } = canvas;
  let seed = galaxy.metadata.seed >>> 0;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const core = galaxy.galacticCore;
  const arms = galaxy.spiralArms;
  const centerX = width * 0.66;
  const centerY = height * 0.5;
  const radius = Math.min(width * 0.42, height * 0.46);

  ctx.fillStyle = "#07040a";
  ctx.fillRect(0, 0, width, height);
  for (let index = 0; index < galaxy.starfield.count; index += 1) {
    const x = random() * width;
    const y = random() * height;
    const size = random() > 0.96 ? 1.8 : 0.7;
    ctx.globalAlpha = 0.45 + random() * 0.55;
    ctx.fillStyle = galaxy.starfield.colorTemperatures[index % galaxy.starfield.colorTemperatures.length];
    ctx.fillRect(x, y, size, size);
    if (galaxy.starfield.brightStarSpikes && size > 1) {
      ctx.globalAlpha = 0.45;
      ctx.fillRect(x - 3, y + 0.7, size + 6, 0.5);
      ctx.fillRect(x + 0.7, y - 3, 0.5, size + 6);
    }
  }
  ctx.globalAlpha = 1;

  if (arms.visible) {
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate((arms.tiltDegrees * Math.PI) / 180);
    ctx.scale(1, arms.inclinationAspect);
    const halo = ctx.createRadialGradient(0, 0, radius * 0.08, 0, 0, radius);
    halo.addColorStop(0, `${arms.colors.armVioletHalo}bb`);
    halo.addColorStop(0.55, `${arms.colors.armBlueOuter}45`);
    halo.addColorStop(1, "transparent");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalCompositeOperation = "lighter";
    const pointCount = Math.round(150 * arms.densityMultiplier);
    for (let arm = 0; arm < 2; arm += 1) {
      for (let index = 0; index < pointCount; index += 1) {
        const progress = index / pointCount;
        const distance = radius * (0.12 + progress * 0.8);
        const angle = arm * Math.PI + progress * Math.PI * 4.2;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        ctx.globalAlpha = 0.18 + (1 - progress) * 0.38;
        ctx.fillStyle = progress < 0.28
          ? arms.colors.diskWarmInner
          : arms.colors.armBlueOuter;
        ctx.beginPath();
        ctx.arc(x, y, 1 + (1 - progress) * 2, 0, Math.PI * 2);
        ctx.fill();
        const hiiDensity = Math.max(0, arms.hiiNebulaDensity || 0);
        const nebulaEvery = Math.max(4, Math.round(14 / Math.max(0.1, hiiDensity)));
        if (index % nebulaEvery === 0) {
          const nebulaRadius = 3 + random() * 4;
          const nebula = ctx.createRadialGradient(x, y, 0, x, y, nebulaRadius);
          nebula.addColorStop(0, `${arms.colors.hiiMagenta}b3`);
          nebula.addColorStop(0.45, `${arms.colors.hiiCrimson}66`);
          nebula.addColorStop(1, "transparent");
          ctx.globalAlpha = 0.3 + random() * 0.25;
          ctx.fillStyle = nebula;
          ctx.beginPath();
          ctx.arc(x, y, nebulaRadius, 0, Math.PI * 2);
          ctx.fill();
        }
        if (index % 9 === 0) {
          ctx.globalAlpha = 0.6;
          ctx.fillStyle = index % 18 === 0 ? arms.colors.hiiMagenta : arms.colors.starWhite;
          ctx.beginPath();
          ctx.arc(x, y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    if (arms.dustLaneOpacity > 0) {
      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha = Math.min(0.36, arms.dustLaneOpacity * 0.3);
      ctx.strokeStyle = arms.colors.dustAmberDark;
      ctx.lineWidth = Math.max(2, radius * 0.07);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-radius * 0.9, radius * 0.08);
      ctx.bezierCurveTo(-radius * 0.4, -radius * 0.12, radius * 0.12, radius * 0.14, radius * 0.9, -radius * 0.04);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = "source-over";

    if (core.visible) {
      const bulge = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * core.bulgeRadius * 2.2);
      bulge.addColorStop(0, core.colors.centerWhite);
      bulge.addColorStop(0.22, core.colors.innerCream);
      bulge.addColorStop(0.65, core.colors.midPeach);
      bulge.addColorStop(1, `${core.colors.outerWarmGlow}00`);
      ctx.globalAlpha = Math.min(1, core.intensity / 1.3);
      ctx.fillStyle = bulge;
      ctx.beginPath();
      ctx.arc(0, 0, radius * core.bulgeRadius * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  for (const satellite of arms.satelliteGalaxies || []) {
    const x = centerX + satellite.x * radius;
    const y = centerY + satellite.y * radius * arms.inclinationAspect;
    const satelliteRadius = radius * satellite.radiusX;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((satellite.tiltDeg * Math.PI) / 180);
    ctx.scale(1, satellite.radiusY / satellite.radiusX);
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, satelliteRadius * 2.5);
    glow.addColorStop(0, satellite.colorCore);
    glow.addColorStop(0.25, satellite.colorHalo);
    glow.addColorStop(1, "transparent");
    ctx.globalAlpha = Math.min(1, satellite.intensity);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, satelliteRadius * 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

function renderEvents() {
  const list = $("#events-list");
  if (!list || !eventData) return;
  const now = Date.now();
  const events = eventData.events
    .filter((event) => event.endsAt > now &&
      (account?.adminMode ||
        event.startsAt - (event.scheduledDaysBefore || 0) * 24 * 60 * 60 * 1000 <= now))
    .sort((left, right) => left.startsAt - right.startsAt);
  if (!events.length) {
    const empty = document.createElement("p");
    empty.className = "inbox-empty";
    empty.textContent = t("eventsEmpty");
    list.replaceChildren(empty);
    updateEventBadge();
    return;
  }
  list.replaceChildren(...events.map((event) => {
    const startsAt = timestamp(event.startsAt);
    const endsAt = timestamp(event.endsAt);
    const locked = !account?.adminMode && event.startsAt > now && event.scheduledDaysBefore > 0;
    const completed = isEventCompleted(event);
    const hasGalaxyCard = event.id === "solar-neon-2027" && event.cardGalaxy &&
      isVersion12BannerAvailable();
    const card = document.createElement("article");
    card.className = `event-list-card${hasGalaxyCard ? " solar-neon-event-card" : ""}`;
    card.classList.toggle("event-locked", locked);
    card.classList.toggle("event-completed", completed);
    if (hasGalaxyCard) {
      const canvas = document.createElement("canvas");
      canvas.className = "solar-neon-galaxy";
      canvas.width = 720;
      canvas.height = 500;
      canvas.setAttribute("aria-hidden", "true");
      const veil = document.createElement("div");
      veil.className = "solar-neon-galaxy-veil";
      card.append(canvas, veil);
      drawEventGalaxy(canvas, event.cardGalaxy);
    }
    const copy = document.createElement("div");
    if (hasGalaxyCard) copy.className = "solar-neon-event-copy";
    const title = document.createElement("h3");
    title.textContent = `${locked ? "🔒 " : ""}${localizedText(event.title)}`;
    const description = document.createElement("p");
    description.textContent = localizedText(event.description);
    const dates = document.createElement("small");
    dates.className = "event-date-range";
    const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: "medium", timeStyle: "short" });
    dates.textContent = t("eventDateRange")
      .replace("{start}", dateFormat.format(startsAt))
      .replace("{end}", dateFormat.format(endsAt));
    const timer = document.createElement("small");
    const active = event.startsAt <= now;
    timer.className = active ? "event-active" : "event-upcoming";
    timer.dataset.eventCountdown = "";
    timer.dataset.startsAt = String(startsAt);
    timer.dataset.endsAt = String(endsAt);
    timer.textContent = `${t(active ? "eventActive" : "eventUpcoming")} · ${t(active ? "eventEndsIn" : "eventStartsIn")} ${formatDuration(Math.max(0, (active ? endsAt : startsAt) - now))}`;
    copy.append(title, description, dates, timer);
    if (completed) {
      const completion = document.createElement("small");
      completion.className = "event-completed-status";
      completion.setAttribute("role", "status");
      completion.textContent = t("eventCompleted");
      copy.append(completion);
    }
    const button = document.createElement("button");
    button.className = "neon-button cyan";
    button.type = "button";
    button.dataset.eventId = event.id;
    button.textContent = t("viewEvent");
    card.append(copy, button);
    return card;
  }));
  updateEventBadge();
  updateEventCountdown();
}

function updateEventCountdown() {
  const now = Date.now();
  updateLoginEventCountdown(now);
  $$("#events-list [data-event-countdown]").forEach((timer) => {
    const active = Number(timer.dataset.startsAt) <= now;
    const targetAt = Number(active ? timer.dataset.endsAt : timer.dataset.startsAt);
    timer.classList.toggle("event-active", active);
    timer.classList.toggle("event-upcoming", !active);
    timer.textContent = `${t(active ? "eventActive" : "eventUpcoming")} · ${t(active ? "eventEndsIn" : "eventStartsIn")} ${formatDuration(Math.max(0, targetAt - now))}`;
  });
  updateEventBadge();

  const eventScreen = $("#screen-event");
  if (!eventScreen || eventScreen.hidden || !activeEventCountdown) return;
  const isActive = activeEventCountdown.startsAt === null || activeEventCountdown.startsAt <= now;
  const targetAt = isActive ? activeEventCountdown.endsAt : activeEventCountdown.startsAt;
  $("#event-countdown").textContent = `${t(isActive ? "eventEndsIn" : "eventStartsIn")} ${formatDuration(Math.max(0, targetAt - now))}`;
  if ($("#play-event-button").dataset.eventId === CLOSE_CALL_EVENT_ID) {
    const event = eventData?.events.find((entry) => entry.id === CLOSE_CALL_EVENT_ID);
    const completed = isEventCompleted(event);
    const retryAt = account?.closeCallRetryAt || 0;
    const waiting = retryAt > now;
    $("#play-event-button").disabled = completed || waiting;
    $("#close-call-event-retry").hidden = !isActive || completed || !waiting;
    $("#close-call-event-retry").textContent = t("closeCallRetryPay")
      .replace("{amount}", CLOSE_CALL_RETRY_COST_DIAMONDS.toLocaleString(language));
    $("#event-retry-status").hidden = !isActive || completed || !waiting;
    $("#event-retry-status").textContent = waiting
      ? t("closeCallRetryWait")
        .replace("{time}", formatDuration(retryAt - now))
        .replace("{amount}", CLOSE_CALL_RETRY_COST_DIAMONDS.toLocaleString(language))
      : "";
  }
}

function renderCloseCallRetryStatus() {
  const panel = $("#close-call-retry-panel");
  if (!panel) return;
  const isFailedCloseCall = game.eventId === CLOSE_CALL_EVENT_ID &&
    game.overlayMode === "over" && game.lives <= 0 &&
    !isEventCompleted(eventData?.events.find((entry) => entry.id === CLOSE_CALL_EVENT_ID));
  panel.hidden = !isFailedCloseCall;
  if (!isFailedCloseCall) return;
  const retryAt = account?.closeCallRetryAt || 0;
  const remaining = Math.max(0, retryAt - Date.now());
  $("#close-call-retry-status").textContent = remaining > 0
    ? t("closeCallRetryWait")
      .replace("{time}", formatDuration(remaining))
      .replace("{amount}", CLOSE_CALL_RETRY_COST_DIAMONDS.toLocaleString(language))
    : t("closeCallRetryReady");
  const button = $("#close-call-retry-button");
  button.hidden = remaining <= 0;
  button.disabled = !account?.admEnabled &&
    (account?.diamonds || 0) < CLOSE_CALL_RETRY_COST_DIAMONDS;
  button.textContent = t("closeCallRetryPay")
    .replace("{amount}", CLOSE_CALL_RETRY_COST_DIAMONDS.toLocaleString(language));
  $("#restart-button").hidden = remaining > 0;
}

function purchaseCloseCallRetry() {
  const event = eventData?.events.find((entry) => entry.id === CLOSE_CALL_EVENT_ID);
  if (!account || !event || isEventCompleted(event)) return;
  const retryAt = account.closeCallRetryAt || 0;
  if (retryAt <= Date.now()) {
    void startGame(CLOSE_CALL_EVENT_ID);
    return;
  }
  if (!account.admEnabled && account.diamonds < CLOSE_CALL_RETRY_COST_DIAMONDS) {
    showToast(t("closeCallRetryInsufficient")
      .replace("{amount}", CLOSE_CALL_RETRY_COST_DIAMONDS.toLocaleString(language)));
    return;
  }
  openSpendConfirmation({
    title: t("closeCallRetryPay").replace(
      "{amount}", CLOSE_CALL_RETRY_COST_DIAMONDS.toLocaleString(language)
    ),
    description: t("spendDescription"),
    currency: "diamonds",
    amount: CLOSE_CALL_RETRY_COST_DIAMONDS,
    onConfirm: completeCloseCallRetryPurchase
  });
}

function completeCloseCallRetryPurchase() {
  const event = eventData?.events.find((entry) => entry.id === CLOSE_CALL_EVENT_ID);
  if (!account || !event || isEventCompleted(event) ||
    (account.closeCallRetryAt || 0) <= Date.now()) return false;
  if (!account.admEnabled && account.diamonds < CLOSE_CALL_RETRY_COST_DIAMONDS) {
    showToast(t("closeCallRetryInsufficient")
      .replace("{amount}", CLOSE_CALL_RETRY_COST_DIAMONDS.toLocaleString(language)));
    return false;
  }
  try {
    persistAccount({
      ...account,
      diamonds: account.admEnabled
        ? account.diamonds
        : account.diamonds - CLOSE_CALL_RETRY_COST_DIAMONDS,
      closeCallRetryAt: 0
    });
  } catch (error) {
    showToast(error.message);
    return false;
  }
  showToast(t("closeCallRetryPaid"));
  void startGame(CLOSE_CALL_EVENT_ID);
  return true;
}

function saoPauloDateKey(now = Date.now()) {
  const parts = Object.fromEntries(SAO_PAULO_DATE_FORMATTER.formatToParts(new Date(now))
    .map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function currentDailyScoreChallenge(challenge = account?.dailyScoreChallenge, now = Date.now()) {
  const dateKey = saoPauloDateKey(now);
  if (!challenge || challenge.dateKey !== dateKey) return { dateKey, score: 0, rewarded: false };
  const score = Number.isSafeInteger(challenge.score) && challenge.score >= 0
    ? Math.min(challenge.score, DAILY_SCORE_TARGET)
    : 0;
  return {
    dateKey,
    score,
    rewarded: challenge.rewarded === true && score >= DAILY_SCORE_TARGET
  };
}

function recordDailyScoreChallenge(currentAccount, earnedScore, now = Date.now()) {
  const previous = currentDailyScoreChallenge(currentAccount.dailyScoreChallenge, now);
  if (!Number.isFinite(earnedScore) || earnedScore <= 0) {
    return { account: { ...currentAccount, dailyScoreChallenge: previous }, completed: false };
  }
  const score = Math.min(DAILY_SCORE_TARGET, previous.score + Math.floor(earnedScore));
  const completed = score >= DAILY_SCORE_TARGET && !previous.rewarded;
  return {
    account: {
      ...currentAccount,
      coins: completed && !currentAccount.admEnabled
        ? Math.min(MAX_CURRENCY_BALANCE, currentAccount.coins + DAILY_SCORE_REWARD)
        : currentAccount.coins,
      dailyScoreChallenge: {
        dateKey: previous.dateKey,
        score,
        rewarded: previous.rewarded || completed
      }
    },
    completed
  };
}

function loginEventStatus(now = Date.now()) {
  const event = storeData?.neonLoginEvent;
  if (!event) return null;
  const progress = normalizeLoginEventProgress(account?.[loginEventProgressField(event)], event.maxRewards);
  const today = saoPauloDateKey(now);
  const claimed = progress.claimedDays.length;
  const active = now >= timestamp(event.startsAt) && now < timestamp(event.endsAt);
  const ended = now >= timestamp(event.endsAt);
  const alreadyClaimedToday = progress.lastClaimDate === today;
  return {
    today,
    claimed,
    nextDay: claimed + 1,
    active,
    ended,
    alreadyClaimedToday,
    completed: claimed >= event.maxRewards,
    canClaim: Boolean(account) && active && claimed < event.maxRewards && !alreadyClaimedToday
  };
}

function loginEventRewardLabel(reward) {
  if (reward.type === "skill-cards") {
    return t("loginEventRewardSkillCards").replace("{amount}", String(reward.amount));
  }
  if (reward.type === "coins") {
    return t("loginEventRewardCoins").replace("{amount}", reward.amount.toLocaleString(language));
  }
  if (reward.type === "diamonds") {
    return t("loginEventRewardDiamonds").replace("{amount}", reward.amount.toLocaleString(language));
  }
  if (reward.type === "vault-item") return t("loginEventRewardLuckDay");
  if (reward.type === "badge") {
    const badge = badgeData?.badges.find((entry) => entry.id === reward.badgeId);
    return t("loginEventRewardBadge")
      .replace("{name}", localizedText(badge?.name) || t("loginEventBadgeUnknown"));
  }
  throw new Error("Recompensa inválida no evento Login NEON.");
}

function renderLoginEvent() {
  const event = storeData?.neonLoginEvent;
  const list = $("#login-event-rewards");
  if (!event || !list) return;
  const progress = normalizeLoginEventProgress(account?.[loginEventProgressField(event)], event.maxRewards);
  const status = loginEventStatus();
  $("#login-event-progress").textContent = t("loginEventProgress")
    .replace("{claimed}", String(progress.claimedDays.length))
    .replace("{total}", String(event.maxRewards));
  list.replaceChildren(...event.rewards.map((reward) => {
    const card = document.createElement("article");
    const claimed = progress.claimedDays.includes(reward.day);
    const current = reward.day === status.nextDay;
    card.className = `login-event-reward${claimed ? " is-claimed" : current ? " is-current" : " is-locked"}`;
    const day = document.createElement("strong");
    day.className = "login-event-day";
    day.textContent = t("loginEventDay").replace("{day}", String(reward.day));
    const icon = document.createElement("span");
    icon.className = "login-event-reward-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = reward.type === "coins" ? "N"
      : reward.type === "diamonds" ? "◇"
        : reward.type === "vault-item" ? "🎁"
          : reward.type === "skill-cards" ? "▤" : "✧";
    const label = document.createElement("span");
    label.className = "login-event-reward-label";
    label.textContent = loginEventRewardLabel(reward);
    card.append(day, icon, label);
    if (claimed) {
      const state = document.createElement("small");
      state.className = "login-event-reward-state";
      state.textContent = t("loginEventClaimed");
      card.append(state);
    } else if (current && status.canClaim) {
      const claim = document.createElement("button");
      claim.className = "small-button";
      claim.type = "button";
      claim.dataset.loginEventClaim = String(reward.day);
      claim.textContent = t("loginEventClaim");
      card.append(claim);
    } else {
      const state = document.createElement("small");
      state.className = "login-event-reward-state";
      state.textContent = current && status.alreadyClaimedToday
        ? t("loginEventClaimToday")
        : t("loginEventLocked");
      card.append(state);
    }
    return card;
  }));
  updateLoginEventCountdown();
}

function updateLoginEventCountdown(now = Date.now()) {
  const event = storeData?.neonLoginEvent;
  const countdown = $("#login-event-countdown");
  if (!event || !countdown) return;
  const status = loginEventStatus(now);
  const nextClaim = Date.parse(`${status.today}T00:00:00-03:00`) + LOGIN_EVENT_DAY_MS;
  countdown.textContent = now < timestamp(event.startsAt)
    ? t("loginEventStartsIn").replace("{time}", formatDuration(timestamp(event.startsAt) - now))
    : status.ended
      ? t("loginEventClosed")
      : status.completed
        ? t("loginEventCompleted")
        : status.alreadyClaimedToday
          ? t("loginEventNextClaim").replace("{time}", formatDuration(nextClaim - now))
          : t("loginEventAvailableToday");
  const indicator = $("#login-event-ready-indicator");
  if (indicator) indicator.hidden = !status.canClaim;
}

function claimLoginEventReward(requestedDay) {
  const event = storeData?.neonLoginEvent;
  const status = loginEventStatus();
  if (!account || !event || !status?.canClaim || requestedDay !== status.nextDay) {
    showToast(t("loginEventRewardError"));
    return;
  }
  const reward = event.rewards.find((entry) => entry.day === requestedDay);
  if (!reward) {
    showToast(t("loginEventRewardError"));
    return;
  }
  try {
    let updated = { ...account };
    if (reward.type === "coins") {
      if (!account.admEnabled) {
        const balance = account.coins + reward.amount;
        if (!Number.isSafeInteger(balance)) throw new Error(t("rewardBalanceError"));
        updated.coins = balance;
      }
    } else if (reward.type === "diamonds") {
      if (!account.admEnabled) {
        const balance = account.diamonds + reward.amount;
        if (!Number.isSafeInteger(balance)) throw new Error(t("rewardBalanceError"));
        updated.diamonds = balance;
      }
    } else if (reward.type === "vault-item" && reward.itemType === "luck-day-drop") {
      updated = addVaultItem(updated, "luck-day-drop").account;
    } else if (reward.type === "skill-cards") {
      updated.skillCards = Math.min(MAX_CURRENCY_BALANCE, updated.skillCards + reward.amount);
    } else if (reward.type === "badge") {
      if (!badgeData?.badges.some((badge) => badge.id === reward.badgeId)) {
        throw new Error(t("loginEventRewardError"));
      }
      updated = recordBadge(updated, reward.badgeId);
    } else {
      throw new Error(t("loginEventRewardError"));
    }
    const progressField = loginEventProgressField(event);
    const progress = normalizeLoginEventProgress(account[progressField], event.maxRewards);
    updated[progressField] = {
      claimedDays: [...progress.claimedDays, requestedDay],
      lastClaimDate: status.today
    };
    persistAccount(updated);
    renderLoginEvent();
    renderVault();
    showToast(t("loginEventClaimedToast"));
  } catch (error) {
    showToast(error.message);
  }
}

function timestamp(value) {
  return Number.isFinite(value) ? value : Date.parse(value);
}

function recordBadge(nextAccount, badgeId, earnedAt = Date.now()) {
  if (nextAccount.badges?.[badgeId]) return nextAccount;
  return {
    ...nextAccount,
    badges: { ...nextAccount.badges, [badgeId]: earnedAt }
  };
}

function evaluateAccountBadges(nextAccount) {
  if (!badgeData || !skinData) return nextAccount;
  let updatedAccount = nextAccount;
  if (Number.isSafeInteger(updatedAccount.createdAt) && updatedAccount.createdAt > 0) {
    updatedAccount = recordBadge(updatedAccount, "account-created", updatedAccount.createdAt);
    if (updatedAccount.createdAt >= Date.parse("2026-11-02T00:00:00-03:00") &&
      updatedAccount.createdAt < Date.parse("2026-12-01T00:00:00-03:00")) {
      updatedAccount = recordBadge(updatedAccount, "player-beta", updatedAccount.createdAt);
    }
  }
  const owned = new Set(updatedAccount.ownedSkins || []);
  const countRarity = (rarity) => skinCategories.reduce((total, category) =>
    total + skinData.categories[category].filter((skin) =>
      skin.rarity === rarity && owned.has(skin.id)).length, 0);
  const thresholds = [
    ["collect-10-epic", "epic", 10],
    ["collect-5-legendary", "legendary", 5],
    ["collect-30-rare", "rare", 30],
    ["collect-100-common", "common", 100],
    ["collect-200-uncommon", "uncommon", 200]
  ];
  thresholds.forEach(([badgeId, rarity, required]) => {
    if (countRarity(rarity) >= required) updatedAccount = recordBadge(updatedAccount, badgeId);
  });
  if (STARTING_ABILITIES.every((ability) => updatedAccount.startingAbilityTenPacks[ability.id] > 0)) {
    updatedAccount = recordBadge(updatedAccount, "fartura");
  }
  if (updatedAccount.bossesDefeated >= 10) {
    updatedAccount = recordBadge(updatedAccount, "destroyer-of-plans");
  }
  if (updatedAccount.weeklyTop1Wins >= 5) {
    updatedAccount = recordBadge(updatedAccount, "born-winner");
  }
  if (updatedAccount.adminRole === "provisional" || updatedAccount.adminRole === "permanent") {
    updatedAccount = recordBadge(updatedAccount, "admin-account");
  }
  if (updatedAccount.friendResourceGiftCount >= 5) {
    updatedAccount = recordBadge(updatedAccount, "kind-donor");
  }
  if (updatedAccount.friendResourceGiftCount >= 15) {
    updatedAccount = recordBadge(updatedAccount, "extremely-kind-donor");
  }
  if (updatedAccount.friendPassGiftCount >= 1) {
    updatedAccount = recordBadge(updatedAccount, "partner");
  }
  if (updatedAccount.friendPassGiftCount >= 5) {
    updatedAccount = recordBadge(updatedAccount, "kind-partner");
  }
  if (updatedAccount.friendPassGiftCount >= 15) {
    updatedAccount = recordBadge(updatedAccount, "extremely-kind-partner");
  }
  const christmasEvent = eventData?.events.find((event) => event.id === "natal-2026");
  const finalTarget = christmasEvent?.milestoneRewards?.find((reward) =>
    reward.skinId === "ship-christmas-ornament")?.atScore;
  if (finalTarget && (updatedAccount.eventProgress?.[christmasEvent.id] || 0) >= finalTarget) {
    updatedAccount = recordBadge(updatedAccount, "christmas-2026");
  }
  return updatedAccount;
}

function renderBadges() {
  const grid = $("#badge-grid");
  if (!grid || !badgeData || !skinData) return;
  grid.hidden = activeCollectionTab !== "badges";
  $("#medal-list").hidden = activeCollectionTab !== "medals";
  $("#collection-badges-tab").setAttribute("aria-selected", String(activeCollectionTab === "badges"));
  $("#collection-medals-tab").setAttribute("aria-selected", String(activeCollectionTab === "medals"));
  grid.replaceChildren(...badgeData.badges
    .filter((badge) => badge.secret !== true || Boolean(account?.badges?.[badge.id]))
    .map((badge) => {
      const earnedAt = account?.badges?.[badge.id];
      const rarity = skinData.rarities[badge.rarity];
      const target = ACCUMULATION_BADGE_TARGETS[badge.id];
      const current = target
        ? skinCategories.reduce((total, category) => total + skinData.categories[category]
          .filter((skin) => skin.rarity === badge.rarity && ownedSkins.has(skin.id)).length, 0)
        : 0;
      const secretHidden = badge.secret === true && !earnedAt;
      const badgeName = secretHidden ? t("secretBadge") : localizedText(badge.name);
      const button = document.createElement("button");
      button.className = `badge-card rarity-${badge.rarity}${earnedAt ? " badge-earned" : " badge-locked"}${badge.rgb ? " badge-rgb" : ""}`;
      button.type = "button";
      button.dataset.badgeId = badge.id;
      button.style.setProperty("--badge-color", rarity.color);
      button.setAttribute("aria-label", `${badgeName} · ${earnedAt ? t("badgeEarned").replace("{date}", new Date(earnedAt).toLocaleDateString(language)) : t("badgeLocked")}`);
      const icon = document.createElement("span");
      icon.className = "badge-hex";
      icon.textContent = badge.symbol;
      const title = document.createElement("strong");
      title.textContent = badgeName;
      const rarityLabel = document.createElement("small");
      rarityLabel.textContent = localizedText(rarity);
      const lock = document.createElement("span");
      lock.className = "badge-lock";
      lock.textContent = earnedAt ? "✓" : "🔒";
      lock.setAttribute("aria-hidden", "true");
      button.append(icon, title, rarityLabel, lock);
      if (target) {
        const progress = document.createElement("progress");
        progress.className = "badge-progress";
        progress.max = target;
        progress.value = Math.min(current, target);
        progress.setAttribute("aria-label", `${progress.value} / ${target}`);
        const progressCopy = document.createElement("small");
        progressCopy.className = "badge-progress-copy";
        progressCopy.textContent = `${progress.value} / ${target}`;
        button.append(progress, progressCopy);
      }
      return button;
    }));
  renderMedals();
  if (selectedBadgeId && $("#badge-detail-dialog").open) renderBadgeDetails(selectedBadgeId);
}

function populateAdminGiftSkins() {
  const select = $("#admin-gift-form [name='skinId']");
  if (!select || !skinData) return;
  const options = skinCategories.flatMap((category) =>
    skinData.categories[category].map((skin) => {
      const option = document.createElement("option");
      option.value = skin.id;
      option.textContent = `${localizedText(skin.name)} (${t(category)})`;
      return option;
    })
  );
  select.replaceChildren(...options);
}

function populateAdminGiftCatalogs() {
  populateAdminGiftSkins();
  const frameSelect = $("#admin-gift-form [name='frameId']");
  if (frameSelect && profileFrameData) {
    frameSelect.replaceChildren(...profileFrameData.frames.map((frame) => {
      const option = document.createElement("option");
      option.value = frame.id;
      option.textContent = localizedText(frame.nome);
      return option;
    }));
  }
  const badgeSelect = $("#admin-gift-form [name='badgeId']");
  if (badgeSelect && badgeData) {
    badgeSelect.replaceChildren(...badgeData.badges.map((badge) => {
      const option = document.createElement("option");
      option.value = badge.id;
      option.textContent = localizedText(badge.name);
      return option;
    }));
  }
  const colorSelect = $("#admin-gift-form [name='color']");
  if (colorSelect) {
    colorSelect.replaceChildren(...Object.entries(NAME_COLORS).map(([color, details]) => {
      const option = document.createElement("option");
      option.value = color;
      option.textContent = t(details.label);
      return option;
    }));
  }
}

function updateAdminGiftFields() {
  const form = $("#admin-gift-form");
  if (!form) return;
  const type = form.elements.type.value;
  const fields = {
    skin: ["#admin-gift-skin-field", form.elements.skinId],
    "profile-frame": ["#admin-gift-frame-field", form.elements.frameId],
    badge: ["#admin-gift-badge-field", form.elements.badgeId],
    "name-color": ["#admin-gift-name-color-field", form.elements.color]
  };
  for (const [giftType, [fieldSelector, input]] of Object.entries(fields)) {
    const active = type === giftType;
    $(fieldSelector).hidden = !active;
    input.required = active;
  }
  const requiresAmount = type === "coins" || type === "diamonds";
  $("#admin-gift-amount-field").hidden = !requiresAmount;
  form.elements.amount.required = requiresAmount;
}

function renderMedals() {
  const list = $("#medal-list");
  if (!list) return;
  const names = { gold: "medalGold", silver: "medalSilver", bronze: "medalBronze" };
  const groups = new Map();
  for (const medal of account?.medals || []) {
    const key = `${medal.weekId}:${medal.tier}`;
    if (!groups.has(key)) groups.set(key, { ...medal, modes: new Set(), awardedAt: medal.awardedAt });
    const group = groups.get(key);
    group.modes.add(medal.mode);
    group.awardedAt = Math.max(group.awardedAt, medal.awardedAt);
  }
  if (!groups.size) {
    const empty = document.createElement("p");
    empty.className = "medal-empty";
    empty.textContent = t("medalEmpty");
    list.replaceChildren(empty);
    return;
  }
  list.replaceChildren(...[...groups.values()]
    .sort((left, right) => right.awardedAt - left.awardedAt)
    .map((medal) => {
      const card = document.createElement("article");
      card.className = `medal-card medal-${medal.tier}`;
      const icon = document.createElement("span");
      icon.className = "medal-icon";
      icon.textContent = medal.tier === "gold" ? "🥇" : medal.tier === "silver" ? "🥈" : "🥉";
      const copy = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = t(names[medal.tier]);
      const modeLabel = medal.modes.size > 1
        ? t("medalModalityBoth")
        : t(medal.modes.has("ai") ? "medalModalityAi" : "medalModalityPlayers");
      const detail = document.createElement("span");
      detail.textContent = `${t("medalForWeek")} · ${modeLabel}`;
      const date = document.createElement("small");
      const earned = new Date(medal.awardedAt);
      date.textContent = t("medalEarnedOn")
        .replace("{date}", earned.toLocaleDateString(language, { year: "numeric", month: "long", day: "numeric" }))
        .replace("{year}", String(earned.getFullYear()));
      copy.append(title, detail, date);
      card.append(icon, copy);
      return card;
    }));
}

function renderRankedLobby() {
  const enabled = rankedFeaturesEnabled() && rankedLeagueData && account;
  $$('[data-action="ranked-mode"]').forEach((button) => { button.hidden = !enabled; });
  const modeLabelKey = rankedModeActive ? "rankedModeReturn" : "rankedModeEnter";
  const modeLabel = t(modeLabelKey);
  const quickModeToggle = $("#quick-play-mode-toggle");
  quickModeToggle.setAttribute("aria-label", modeLabel);
  quickModeToggle.title = modeLabel;
  $(".quick-nav-label", quickModeToggle).textContent = modeLabel;
  $("#profile-frame-section").hidden = !account || !profileFrameData;
  if (!enabled) {
    $("#ranked-lobby").hidden = true;
    document.body.classList.remove("ranked-mode-active");
    document.body.classList.remove("ranked-global-mode");
    return;
  }
  const rankedConfig = getRankedConfig();
  const progress = NeonLeague.advanceSeason(
    account.rankedLeague,
    Date.now(),
    rankedConfig.season,
    rankedConfig.maxTrophies,
    rankedConfig.aiPlayers
  );
  if (JSON.stringify(progress) !== JSON.stringify(account.rankedLeague)) persistAccount({ ...account, rankedLeague: progress });
  updateRankedSeasonCountdown();
  const division = NeonLeague.currentDivision(rankedLeagueData.divisions, progress.trophies);
  const league = rankedLeagueData.leagues.find((item) => item.id === division.leagueId);
  let globalScope = $("#ranked-global-tab").getAttribute("aria-selected") === "true" &&
    progress.trophies >= rankedLeagueData.maxTrophies;
  if (!globalScope && $("#ranked-global-tab").getAttribute("aria-selected") === "true") {
    $("#ranked-national-tab").setAttribute("aria-selected", "true");
    $("#ranked-global-tab").setAttribute("aria-selected", "false");
  }
  $("#ranked-global-tab").disabled = progress.trophies < rankedLeagueData.maxTrophies;
  $("#ranked-leaderboard-status").textContent = $("#ranked-global-tab").disabled
    ? t("rankedGlobalUnlock")
    : "";
  $("#ranked-lobby").hidden = !rankedModeActive;
  document.body.classList.toggle("ranked-mode-active", rankedModeActive);
  document.body.classList.toggle("ranked-global-mode", globalScope);
  $("#ranked-lobby").style.setProperty("--rank-primary", league.colorPrimary);
  $("#ranked-lobby").style.setProperty("--rank-secondary", league.colorSecondary);
  $("#ranked-division-name").textContent = localizedText(division.name) || division.id;
  $("#ranked-trophy-count").textContent = String(progress.trophies);
  $("#ranked-progress").value = progress.trophies;
  $("#ranked-play-button").disabled = Date.now() < progress.startedAt;
  renderRankedWeeklyMissions();
  $("#ranked-shield").innerHTML = `<svg viewBox="0 0 100 110" role="img"><path d="M50 4 91 20v33c0 25-18 42-41 53C27 95 9 78 9 53V20Z" fill="${league.colorSecondary}" stroke="${league.colorPrimary}" stroke-width="7"/><text x="50" y="62" text-anchor="middle" fill="white" font-size="26" font-weight="bold">${division.level}</text></svg>`;
  const leaders = [
    ...NeonLeague.aiTrophies(globalScope ? "global" : "national", rankedConfig, progress, Date.now()),
    { id: account.playerId, username: account.username, trophies: progress.trophies, isCurrentPlayer: true }
  ];
  $("#ranked-leaderboard-list").replaceChildren(...leaders.sort((a, b) => b.trophies - a.trophies).map((player, index) => {
    const row = document.createElement("li");
    row.className = `ranked-leaderboard-entry${player.isCurrentPlayer ? " player-entry" : ""}`;
    const place = document.createElement("span");
    place.className = "ranked-entry-place";
    place.textContent = String(index + 1);
    const name = document.createElement("span");
    name.className = "ranked-entry-name";
    name.textContent = player.username;
    const trophies = document.createElement("strong");
    trophies.className = "ranked-entry-trophies";
    trophies.textContent = `${player.trophies} 🏆`;
    row.append(place, name, trophies);
    return row;
  }));
}

function updateRankedSeasonCountdown(now = Date.now()) {
  const countdown = $("#ranked-season-countdown");
  if (!rankedFeaturesEnabled() || !rankedLeagueData || !account) {
    countdown.hidden = true;
    countdown.textContent = "";
    return;
  }
  const config = getRankedConfig();
  const durationMs = config.season.durationDays * 24 * 60 * 60 * 1000;
  const progress = NeonLeague.advanceSeason(
    account.rankedLeague,
    now,
    config.season,
    config.maxTrophies,
    config.aiPlayers
  );
  if (!Number.isSafeInteger(progress.startedAt) || !Number.isSafeInteger(durationMs) || durationMs <= 0) {
    countdown.hidden = true;
    countdown.textContent = "";
    return;
  }
  const startsAt = progress.startedAt;
  const startsIn = now < startsAt;
  const targetAt = startsIn ? startsAt : startsAt + durationMs;
  const label = t(startsIn ? "rankedSeasonStartsIn" : "rankedSeasonEndsIn");
  countdown.hidden = false;
  countdown.textContent = label.replace("{time}", formatSeasonCountdown(targetAt - now, "rankedSeasonCountdownFormat"));
}

function currentRankedWeeklyMissions(currentAccount = account) {
  const weekId = currentWeekId();
  const saved = currentAccount?.rankedWeeklyMissions;
  if (!saved || saved.weekId !== weekId) {
    return { weekId, matches: 0, score: 0, rewardedIds: [] };
  }
  return saved;
}

function rankedWeeklyMissionProgress(mission, progress) {
  return mission.metric === "matches" ? progress.matches : progress.score;
}

function rankedWeeklyMissionComplete(mission, progress) {
  return rankedWeeklyMissionProgress(mission, progress) >= mission.goal;
}

function renderRankedWeeklyMissions() {
  const list = $("#ranked-weekly-mission-list");
  if (!list || !account) return;
  const progress = currentRankedWeeklyMissions();
  list.replaceChildren(...RANKED_WEEKLY_MISSIONS.map((mission) => {
    const item = document.createElement("article");
    const complete = rankedWeeklyMissionComplete(mission, progress);
    const rewarded = progress.rewardedIds.includes(mission.id);
    item.className = `ranked-weekly-mission${complete ? " is-complete" : ""}`;
    const title = document.createElement("strong");
    title.textContent = t(mission.title);
    const detail = document.createElement("span");
    const progressKey = mission.metric === "matches" ? "rankedMissionProgressMatches" : "rankedMissionProgressScore";
    detail.textContent = t(progressKey)
      .replace("{current}", Math.min(rankedWeeklyMissionProgress(mission, progress), mission.goal).toLocaleString(language))
      .replace("{goal}", mission.goal.toLocaleString(language));
    const reward = document.createElement("span");
    reward.className = "ranked-weekly-mission-reward";
    reward.textContent = rewarded
      ? t("rankedMissionCompleted")
      : t("rankedMissionReward").replace("{amount}", mission.reward.toLocaleString(language));
    item.append(title, detail, reward);
    return item;
  }));
}

function renderRankedRewardCards() {
  const list = $("#ranked-reward-list");
  if (!list || !rankedLeagueData) return;
  list.replaceChildren(...rankedLeagueData.leagues.map((league) => {
    const details = document.createElement("details");
    details.className = "ranked-reward-league-card";
    details.style.setProperty("--league-primary", league.colorPrimary);
    details.style.setProperty("--league-secondary", league.colorSecondary);
    const summary = document.createElement("summary");
    const shield = document.createElement("span");
    shield.className = "ranked-reward-shield";
    shield.setAttribute("aria-hidden", "true");
    shield.textContent = (localizedText(league.name) || league.id).slice(0, 1);
    const title = document.createElement("strong");
    title.textContent = localizedText(league.name) || league.id;
    summary.append(shield, title);
    const divisions = document.createElement("div");
    divisions.className = "ranked-reward-divisions";
    const leagueDivisions = rankedLeagueData.divisions
      .filter((division) => division.leagueId === league.id)
      .sort((left, right) => left.level - right.level);
    for (const division of leagueDivisions) {
      const card = document.createElement("article");
      card.className = "ranked-reward-division";
      const divisionTitle = document.createElement("strong");
      divisionTitle.textContent = localizedText(division.name) || division.id;
      const rewards = document.createElement("ul");
      rewards.replaceChildren(...division.rewards.map((reward) => {
        const item = document.createElement("li");
        if (reward.type === "coins") {
          item.textContent = `+${reward.amount.toLocaleString(language)} ${t("coins")}`;
        } else if (reward.type === "diamonds") {
          item.textContent = `+${reward.amount.toLocaleString(language)} ${t("diamonds")}`;
        } else if (reward.type === "charge") {
          item.textContent = `+${reward.amount} ${t("rankedRewardCharge")}`;
        } else if (reward.type === "skin") {
          const skin = findSkin(reward.skinId);
          item.textContent = `${t("rankedRewardSkin")}: ${skin ? localizedText(skin.name) : t("rankedRewardSkin")}`;
        } else {
          const badge = badgeData?.badges.find((entry) => entry.id === reward.badgeId);
          item.textContent = `${t("rankedRewardBadge")}: ${badge ? localizedText(badge.name) : t("rankedRewardBadge")}`;
        }
        return item;
      }));
      card.append(divisionTitle, rewards);
      divisions.append(card);
    }
    details.append(summary, divisions);
    return details;
  }));
}

function progressRankedWeeklyMissions(nextAccount, runScore) {
  const current = currentRankedWeeklyMissions(nextAccount);
  const progress = {
    weekId: current.weekId,
    matches: Math.min(1000, current.matches + 1),
    score: Math.min(MAX_GAME_SCORE, current.score + runScore),
    rewardedIds: [...current.rewardedIds]
  };
  const newlyCompleted = RANKED_WEEKLY_MISSIONS.filter((mission) =>
    !progress.rewardedIds.includes(mission.id) && rankedWeeklyMissionComplete(mission, progress));
  const originalCoins = nextAccount.coins;
  let coins = originalCoins;
  for (const mission of newlyCompleted) {
    coins = Math.min(MAX_CURRENCY_BALANCE, coins + mission.reward);
    progress.rewardedIds.push(mission.id);
  }
  return {
    account: { ...nextAccount, coins, rankedWeeklyMissions: progress },
    completedCount: newlyCompleted.length,
    coinsEarned: coins - originalCoins
  };
}

function grantRankedDivisionRewards(nextAccount, progress) {
  const rewardedIds = new Set(progress.rewardedIds);
  const newlyEarned = rankedLeagueData.divisions.filter((division) =>
    division.minTrophies <= progress.trophies && !rewardedIds.has(division.id));
  if (!newlyEarned.length) return { account: nextAccount, progress, count: 0 };

  const updated = {
    ...nextAccount,
    coins: nextAccount.coins,
    diamonds: nextAccount.diamonds,
    ownedSkins: [...nextAccount.ownedSkins],
    badges: { ...nextAccount.badges },
    battlePass: {
      ...nextAccount.battlePass,
      abilityCharges: nextAccount.battlePass.abilityCharges
    }
  };
  for (const division of newlyEarned) {
    for (const reward of division.rewards) {
      if (reward.type === "coins") {
        updated.coins = Math.min(MAX_CURRENCY_BALANCE, updated.coins + reward.amount);
      } else if (reward.type === "diamonds") {
        updated.diamonds = Math.min(MAX_CURRENCY_BALANCE, updated.diamonds + reward.amount);
      } else if (reward.type === "charge") {
        updated.battlePass.abilityCharges += reward.amount;
      } else if (reward.type === "skin") {
        if (!findSkin(reward.skinId)) throw new Error(`Skin de recompensa ausente: ${reward.skinId}`);
        updated.ownedSkins = [...new Set([...updated.ownedSkins, reward.skinId])];
      } else if (reward.type === "badge") {
        if (!badgeData.badges.some((badge) => badge.id === reward.badgeId)) {
          throw new Error(`Emblema de recompensa ausente: ${reward.badgeId}`);
        }
        updated.badges[reward.badgeId] ||= Date.now();
      }
    }
    rewardedIds.add(division.id);
  }
  return {
    account: updated,
    progress: { ...progress, rewardedIds: [...rewardedIds] },
    count: newlyEarned.length
  };
}

function profileFrameArtworkUri(frame) {
  if (frame.id !== "sol_e_terra" || typeof frame.svgInline !== "string") return frame.dataUri;
  const svg = frame.svgInline
    .replace(
      /<g>\s*<!-- Brilho atmosférico azul da Terra -->/,
      '<g transform="translate(28 0)"> <!-- Brilho atmosférico azul da Terra -->'
    )
    .replace(
      '<g class="nebula-spin">',
      '<g class="nebula-spin" transform="translate(-28 0)">'
    )
    .replace(
      'fill="none" stroke="#fb923c" stroke-width="2"',
      'fill="none" stroke="none" stroke-width="0"'
    );
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function applyProfileFrame(element, frameId) {
  if (!element || !profileFrameData) return;
  const requestedFrame = profileFrameData.frames.find((item) => item.id === frameId);
  const frame = requestedFrame &&
    (!isVersion12ProfileFrame(requestedFrame.id) || isVersion12BannerAvailable())
    ? requestedFrame
    : profileFrameData.frames[0];
  if (!frame) return;
  const artworkUri = profileFrameArtworkUri(frame);
  element.classList.toggle("frame-artwork", Boolean(artworkUri));
  element.classList.toggle("frame-scanline", frame.detalhes.animacao === "scanline");
  element.classList.toggle("frame-corners", frame.detalhes.cantos === "cantoneiras");
  element.classList.toggle("frame-aurora", frame.fundoEfeito === "aurora");
  element.classList.toggle("frame-sol-terra", frame.fundoEfeito === "sol_terra");
  element.classList.toggle("frame-pulse", frame.detalhes.animacao === "pulso");
  element.classList.toggle("frame-spectral", frame.detalhes.ornamento === "fluxo_espectral");
  element.style.setProperty("--frame-border", frame.borda.cor);
  element.style.setProperty("--frame-background", frame.fundo);
  element.style.setProperty("--frame-width", `${frame.borda.largura}px`);
  element.style.setProperty("--frame-radius", `${frame.borda.raio}px`);
  element.style.setProperty("--frame-style", frame.borda.estilo);
  element.style.setProperty("--frame-glow", frame.brilho.cor);
  element.style.setProperty("--frame-glow-size", `${frame.brilho.intensidade}px`);
  element.style.setProperty("--frame-detail", frame.detalhes.corDetalhe);
  element.style.setProperty("--frame-secondary", frame.detalhes.corSecundaria);
  element.style.backgroundImage = artworkUri ? `url("${artworkUri}")` : "";
  element.style.backgroundPosition = artworkUri ? "center" : "";
  element.style.backgroundRepeat = artworkUri ? "no-repeat" : "";
  element.style.backgroundSize = artworkUri ? "100% 100%" : "";
}

function acquiredBattlePassSeasonIds(battlePass) {
  const progressBySeason = battlePass?.seasonProgress && typeof battlePass.seasonProgress === "object"
    ? { ...battlePass.seasonProgress }
    : {};
  if (battlePass?.seasonId) progressBySeason[battlePass.seasonId] = battlePass;
  return Object.entries(progressBySeason)
    .filter(([, progress]) => progress?.premium === true)
    .map(([seasonId]) => seasonId);
}

function battlePassSeasonId(pass) {
  return pass?.seasonId || pass?.id;
}

function shouldShowBattlePassInCollection(pass, purchased, now = Date.now()) {
  const seasonId = battlePassSeasonId(pass);
  const visibleFrom = timestamp(pass.visibleFrom);
  if (now >= visibleFrom) return true;
  const offer = storeData?.passPresale;
  return Boolean(purchased && offer?.seasonId === seasonId &&
    now >= timestamp(offer.startsAt) && now < timestamp(offer.endsAt) && now < visibleFrom);
}

function renderBattlePassCollection(element, ownedSeasonIds, visible = true) {
  if (!element) return;
  element.hidden = !visible;
  element.replaceChildren();
  if (!visible) return;
  const heading = document.createElement("h3");
  heading.textContent = t("profilePasses");
  element.append(heading);
  const owned = new Set(ownedSeasonIds);
  const now = Date.now();
  for (const pass of [originalBattlePassData, solarSystemBattlePassData].filter(Boolean)) {
    const seasonId = battlePassSeasonId(pass);
    const purchased = owned.has(seasonId);
    if (!shouldShowBattlePassInCollection(pass, purchased, now)) continue;
    const card = document.createElement("article");
    card.className = `profile-pass-card ${purchased ? "owned" : "silver"}`;
    const emblem = document.createElement("span");
    emblem.className = "profile-pass-emblem";
    emblem.setAttribute("aria-hidden", "true");
    emblem.textContent = seasonId === "solar-system-2027" ? "☀" : "✦";
    const name = document.createElement("strong");
    name.textContent = localizedText(pass.seasonName);
    const status = document.createElement("small");
    status.textContent = t(purchased ? "profilePassOwned" : "profilePassUnowned");
    card.append(emblem, name, status);
    element.append(card);
  }
}

function renderLeagueSummary(element, rawProgress) {
  if (!element || !rankedLeagueData || !rankedFeaturesEnabled()) {
    if (element) element.hidden = true;
    return;
  }
  const rankedConfig = getRankedConfig();
  const progress = NeonLeague.advanceSeason(
    rawProgress,
    Date.now(),
    rankedConfig.season,
    rankedConfig.maxTrophies,
    rankedConfig.aiPlayers
  );
  const division = NeonLeague.currentDivision(rankedLeagueData.divisions, progress.trophies);
  const league = rankedLeagueData.leagues.find((entry) => entry.id === division.leagueId);
  if (!league) {
    element.hidden = true;
    return;
  }
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("viewBox", "0 0 100 110");
  icon.setAttribute("class", "profile-league-mini-shield");
  const shield = document.createElementNS(icon.namespaceURI, "path");
  shield.setAttribute("d", "M50 4 91 20v33c0 25-18 42-41 53C27 95 9 78 9 53V20Z");
  shield.setAttribute("fill", league.colorSecondary);
  shield.setAttribute("stroke", league.colorPrimary);
  shield.setAttribute("stroke-width", "7");
  icon.append(shield);
  const copy = document.createElement("span");
  copy.textContent = `${localizedText(division.name) || division.id} · ${progress.trophies} 🏆`;
  element.replaceChildren(icon, copy);
  element.style.setProperty("--rank-primary", league.colorPrimary);
  element.hidden = false;
}

function renderRankedSeasonHistory(element, rawProgress, visible) {
  if (!element || !visible || !rankedFeaturesEnabled() || !rankedLeagueData) {
    if (element) {
      element.hidden = true;
      element.replaceChildren();
    }
    return;
  }
  const rankedConfig = getRankedConfig();
  const progress = NeonLeague.advanceSeason(
    rawProgress,
    Date.now(),
    rankedConfig.season,
    rankedConfig.maxTrophies,
    rankedConfig.aiPlayers
  );
  const history = progress.history;
  const heading = document.createElement("h3");
  heading.textContent = t("rankedHistoryTitle");
  const list = document.createElement("ul");
  list.replaceChildren(...history.slice().reverse().map((entry) => {
    const item = document.createElement("li");
    const seasonNumber = entry.seasonId.match(/season-(\d+)/i)?.[1] || entry.seasonId;
    item.textContent = t("rankedHistoryEntry")
      .replace("{season}", t("rankedHistorySeason").replace("{number}", seasonNumber))
      .replace("{national}", String(entry.nationalPlace))
      .replace("{global}", String(entry.globalPlace))
      .replace("{trophies}", entry.trophies.toLocaleString(language));
    return item;
  }));
  element.replaceChildren(heading, ...(history.length ? [list] : [
    Object.assign(document.createElement("p"), { textContent: t("rankedHistoryEmpty") })
  ]));
  element.hidden = false;
}

function renderOwnProfile() {
  const grid = $("#profile-badge-grid");
  if (!grid || !account || !badgeData || !skinData) return;
  $("#own-profile-username").textContent = account.username;
  applyNameColor($("#own-profile-username"), account.nameColor);
  $("#own-profile-username").classList.toggle("creator-name-gold", account.creatorOfficial === true);
  $("#own-profile-username").classList.toggle("admin-gold-name", account.adminRole === "permanent");
  $("#own-profile-username").classList.toggle("adm-name-rgb", account.admEnabled === true);
  $("#own-profile-player-id").textContent = account.playerId;
  $("#own-profile-score").textContent = t("playerProfileScore")
    .replace("{score}", Number(account.bestScore || 0).toLocaleString(language));
  renderRankedLobby();
  renderLeagueSummary($("#own-profile-league"), account.rankedLeague);
  renderRankedSeasonHistory($("#own-ranked-history"), account.rankedLeague, true);
  renderBattlePassCollection($("#own-profile-passes"), acquiredBattlePassSeasonIds(account.battlePass));
  renderOwnResources();

  const equippedBadges = Array.isArray(account.equippedBadges) ? account.equippedBadges : [];
  $("#profile-equipped-badges").replaceChildren(...(equippedBadges.length
    ? equippedBadges.map((badgeId) => badgeData.badges.find((badge) => badge.id === badgeId)).filter(Boolean)
      .map((badge) => createProfileBadge(badge, account.badges?.[badge.id], false))
    : [Object.assign(document.createElement("p"), {
      className: "profile-empty",
      textContent: t("playerProfileNoBadges")
    })]));
  renderNameColors();

  const status = $("#profile-database-status");
  if (profileStatusMessage) {
    status.textContent = profileStatusMessage;
  } else if (profileStatusKey) {
    status.textContent = t(profileStatusKey);
  } else if (verifiedProfileBadges === null) {
    status.textContent = account.cloudUid ? t("profileChecking") : t("profileDatabaseRequired");
  }

  const frameOptions = $("#profile-frame-options");
  if (frameOptions && profileFrameData && account) {
    frameOptions.replaceChildren(...profileFrameData.frames
      .filter((frame) => account.ownedProfileFrames.includes(frame.id) &&
        (!isVersion12ProfileFrame(frame.id) || isVersion12BannerAvailable()))
      .map((frame) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "profile-frame-option";
        button.setAttribute("aria-pressed", String(account.equippedProfileFrame === frame.id));
        button.textContent = localizedText(frame.nome);
        applyProfileFrame(button, frame.id);
        button.addEventListener("click", () => persistAccount({ ...account, equippedProfileFrame: frame.id }));
        return button;
      }));
    applyProfileFrame(document.querySelector(".profile-summary"), account.equippedProfileFrame);
  }

  grid.replaceChildren(...badgeData.badges
    .filter((badge) => badge.secret !== true || verifiedProfileBadges?.has(badge.id))
    .map((badge) => {
    const earnedAt = verifiedProfileBadges?.get(badge.id);
    const equipped = equippedBadges.includes(badge.id);
    const locked = !Number.isSafeInteger(earnedAt) || earnedAt <= 0;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `profile-badge-option${equipped ? " equipped" : ""}${locked ? " locked" : ""}${badge.rgb ? " badge-rgb" : ""}`;
    button.disabled = !account.cloudUid || verifiedProfileBadges === null || locked ||
      profileBadgeSaveInProgress || (!equipped && equippedBadges.length >= 3);
    button.setAttribute("aria-pressed", String(equipped));
    const badgeName = badge.secret === true && locked ? t("secretBadge") : localizedText(badge.name);
    button.setAttribute("aria-label", `${badgeName} · ${locked ? t("badgeLocked") : equipped ? t("unequipBadge") : t("equipBadge")}`);
    button.style.setProperty("--badge-color", skinData.rarities[badge.rarity].color);
    const icon = document.createElement("span");
    icon.className = "badge-hex";
    icon.textContent = badge.symbol;
    const name = document.createElement("strong");
    name.textContent = badgeName;
    const action = document.createElement("small");
    action.textContent = locked ? t("badgeLocked") : equipped ? t("unequipBadge") : t("equipBadge");
    button.append(icon, name, action);
    button.addEventListener("click", () => void toggleEquippedBadge(badge.id));
    return button;
  }));
}

function renderAdmScreen() {
  const counter = $("#adm-pass-gift-limit");
  if (!counter || !account) return;
  counter.textContent = t("admPassGiftLimit").replace("{sent}", String(account.admPassGiftCount || 0));
}

function unlockAdmCollection() {
  if (!account?.admEnabled || !account.cloudUid) {
    showToast(t("admUnlockCollectionRequiresAdm"));
    return;
  }
  if (!skinData || !badgeData || !profileFrameData) {
    showToast(t("admUnlockCollectionUnavailable"));
    return;
  }
  const unlockedAt = Date.now();
  const ownedSkins = new Set(account.ownedSkins);
  skinCategories.flatMap((category) => skinData.categories[category])
    .forEach((skin) => ownedSkins.add(skin.id));
  const ownedProfileFrames = new Set(account.ownedProfileFrames);
  profileFrameData.frames
    .filter((frame) => !isVersion12ProfileFrame(frame.id) || isVersion12BannerAvailable())
    .forEach((frame) => ownedProfileFrames.add(frame.id));
  const badges = { ...account.badges };
  badgeData.badges.forEach((badge) => {
    if (!badges[badge.id]) badges[badge.id] = unlockedAt;
  });
  try {
    persistAccount({
      ...account,
      ownedSkins: [...ownedSkins],
      ownedProfileFrames: [...ownedProfileFrames],
      ownedNameColors: [...new Set([...account.ownedNameColors, ...Object.keys(NAME_COLORS)])],
      badges
    });
    showToast(t("admUnlockCollectionSuccess"));
  } catch (error) {
    showToast(error.message);
  }
}

function renderUsernameSettings() {
  if (!account) return;
  $("#username-settings-row").hidden = !account.cloudUid;
  $("#settings-username").textContent = account.username || "";
  applyNameColor($("#settings-username"), account.nameColor);
  $("#settings-username").classList.toggle("adm-name-rgb", account.admEnabled === true);
  const nextUsernameChangeAt = account.usernameChangedAt
    ? account.usernameChangedAt + 30 * 24 * 60 * 60 * 1000
    : 0;
  $("#username-change-hint").textContent = nextUsernameChangeAt > Date.now()
    ? t("usernameChangeNext").replace("{date}", new Date(nextUsernameChangeAt).toLocaleDateString(language))
    : t("usernameChangeHint");
}

function applyNameColor(element, color) {
  if (!element) return;
  element.classList.remove(...NAME_COLOR_CLASS_NAMES);
  if (Object.hasOwn(NAME_COLORS, color)) {
    element.classList.add(`name-color-${color}`);
    element.style.setProperty("--name-color", NAME_COLORS[color].css);
  } else {
    element.style.removeProperty("--name-color");
  }
}

function renderNameColors() {
  const list = $("#profile-name-colors");
  if (!list || !account) return;
  const owned = new Set(account.ownedNameColors);
  const goldUnlocked = account.battlePass.premium &&
    account.battlePass.premiumClaimed.includes(25) && owned.has("gold");
  list.replaceChildren(...Object.entries(NAME_COLORS).map(([color, details]) => {
    const available = owned.has(color) && (color !== "gold" || goldUnlocked);
    const selected = account.nameColor === color;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `name-color-option${selected ? " selected" : ""}`;
    button.dataset.nameColor = color;
    button.disabled = color === "gold" && !goldUnlocked;
    button.setAttribute("aria-pressed", String(selected));
    button.style.setProperty("--name-color", details.css);
    const swatch = document.createElement("span");
    swatch.className = "name-color-swatch";
    swatch.setAttribute("aria-hidden", "true");
    const label = document.createElement("strong");
    label.textContent = t(details.label);
    const action = document.createElement("small");
    action.textContent = selected
      ? t("nameColorSelected")
      : available
        ? t("nameColorSelect")
        : color === "gold"
          ? t("nameColorPassUnlock")
          : t("nameColorBuy");
    button.append(swatch, label, action);
    return button;
  }));
}

function selectNameColor(color, spendConfirmed = false) {
  const details = NAME_COLORS[color];
  if (!account || !details) return;
  const owned = account.ownedNameColors.includes(color);
  const goldUnlocked = color === "gold" && account.battlePass.premium &&
    account.battlePass.premiumClaimed.includes(25) && owned;
  if (color === "gold" && !goldUnlocked) {
    showToast(t("nameColorPassUnlock"));
    return;
  }
  if (!owned) {
    if (account.coins < details.price) {
      showToast(t("nameColorInsufficient"));
      return;
    }
    if (!spendConfirmed) {
      openSpendConfirmation({
        title: t(details.label),
        description: t("spendDescription"),
        currency: "coins",
        amount: details.price,
        onConfirm: () => selectNameColor(color, true)
      });
      return;
    }
    try {
      persistAccount({
        ...account,
        coins: account.coins - details.price,
        ownedNameColors: [...account.ownedNameColors, color],
        nameColor: color
      });
    } catch (error) {
      showToast(error.message);
      return false;
    }
    showToast(t("nameColorPurchased"));
    return true;
  }
  try {
    persistAccount({ ...account, nameColor: color });
    return true;
  } catch (error) {
    showToast(error.message);
    return false;
  }
}

function renderOwnResources() {
  const resources = $("#own-profile-resources");
  if (!resources || !account) return;
  const entries = [
    [t("coins"), formatCurrencyBalance(account.coins)],
    [t("diamonds"), formatCurrencyBalance(account.diamonds)],
    [t("skins"), account.ownedSkins.length.toLocaleString(language)],
    [t("battlePass"), `${account.battlePass.level}/${battlePassData?.levels.length || 40} · ${account.battlePass.premium ? t("friendPassGold") : t("friendPassSilver")}`]
  ];
  resources.replaceChildren(...entries.map(([label, value]) => {
    const item = document.createElement("div");
    item.className = "profile-resource-item";
    const amount = document.createElement("strong");
    amount.textContent = value;
    const title = document.createElement("span");
    title.textContent = label;
    item.append(amount, title);
    return item;
  }));
}

async function loadFriends(options = {}) {
  const ownerUid = account?.cloudUid;
  if (!ownerUid) {
    friendsOwnerUid = null;
    friendsData = { friends: [], incoming: [], outgoing: [] };
    updateInboxBadge();
    renderFriends();
    $("#friends-status").textContent = isGuestAccount() ? t("guestCloudFeaturesHint") : "";
    return;
  }
  if (friendsLoadInProgress) return;
  friendsLoadInProgress = true;
  try {
    const response = await cloudRequest("/api/friends");
    if (account?.cloudUid !== ownerUid) return;
    friendsOwnerUid = ownerUid;
    friendsData = {
      friends: Array.isArray(response.friends) ? response.friends : [],
      incoming: Array.isArray(response.incoming) ? response.incoming : [],
      outgoing: Array.isArray(response.outgoing) ? response.outgoing : []
    };
    $("#friends-status").textContent = "";
    renderFriends();
    updateInboxBadge();
    if (!$("#screen-inbox").hidden) renderInbox();
  } catch (error) {
    if (account?.cloudUid === ownerUid) {
      $("#friends-status").textContent = error.message;
      if (!options.silent || !$("#screen-friends").hidden) showToast(error.message);
    }
  } finally {
    friendsLoadInProgress = false;
  }
}

function renderFriends() {
  const friendList = $("#friends-list");
  const requestList = $("#friend-requests-list");
  if (!friendList || !requestList) return;
  if (!friendsData.friends.length) {
    const empty = document.createElement("p");
    empty.className = "inbox-empty";
    empty.textContent = t("friendListEmpty");
    friendList.replaceChildren(empty);
  } else {
    friendList.replaceChildren(...friendsData.friends.map((friend) => {
      const card = document.createElement("article");
      card.className = "friend-entry";
      const copy = document.createElement("div");
      copy.className = "friend-entry-copy";
      const name = document.createElement("strong");
      applyNameColor(name, friend.nameColor);
      name.classList.toggle("creator-name-gold", friend.creatorOfficial === true);
      name.classList.toggle("adm-name-rgb", friend.admEnabled === true);
      name.textContent = friend.username;
      const score = document.createElement("small");
      score.textContent = `${t("playerProfileScore").replace("{score}", Number(friend.bestScore || 0).toLocaleString(language))} · ${friend.uid}`;
      copy.append(name, score);
      const actions = document.createElement("div");
      actions.className = "friend-entry-actions";
      const view = document.createElement("button");
      view.className = "small-button";
      view.type = "button";
      view.dataset.friendProfile = friend.uid;
      view.textContent = t("friendViewProfile");
      const remove = document.createElement("button");
      remove.className = "small-button";
      remove.type = "button";
      remove.dataset.removeFriend = friend.uid;
      remove.textContent = t("friendRemove");
      actions.append(view, remove);
      card.append(copy, actions);
      return card;
    }));
  }
  if (!friendsData.incoming.length) {
    const empty = document.createElement("p");
    empty.className = "inbox-empty";
    empty.textContent = t("friendRequestsEmpty");
    requestList.replaceChildren(empty);
  } else {
    requestList.replaceChildren(...friendsData.incoming.map((request) =>
      createFriendRequestCard(request, true)));
  }
}

async function loadClans(options = {}) {
  const ownerUid = account?.cloudUid;
  if (!ownerUid) {
    clanData = { clans: [], ownClan: null };
    $("#clans-status").textContent = isGuestAccount() ? t("guestCloudFeaturesHint") : "";
    renderClans();
    return;
  }
  if (clansLoadInProgress) return;
  clansLoadInProgress = true;
  try {
    const response = await cloudRequest("/api/clans");
    if (account?.cloudUid !== ownerUid) return;
    clanData = {
      clans: Array.isArray(response.clans) ? response.clans : [],
      ownClan: response.ownClan || null
    };
    if (clanData.ownClan?.id) {
      const details = await cloudRequest(`/api/clans/${encodeURIComponent(clanData.ownClan.id)}`);
      if (account?.cloudUid !== ownerUid) return;
      clanData.ownClan = details.clan || clanData.ownClan;
    }
    if (clanInitialViewPending) {
      activeClansTab = clanData.ownClan ? "overview" : "discover";
      clanInitialViewPending = false;
    }
    $("#clans-status").textContent = "";
    renderClans();
  } catch (error) {
    if (account?.cloudUid === ownerUid) {
      $("#clans-status").textContent = error.message;
      if (!options.silent || !$("#screen-clans").hidden) showToast(error.message);
    }
  } finally {
    clansLoadInProgress = false;
  }
}

function clanAccessLabel(access) {
  return ({
    public: t("clanPublic"),
    approval: t("clanAccessApprovalLabel"),
    closed: t("clanClosed")
  })[access] || t("clanClosed");
}

function clanCrestElement(crestId, className = "clan-crest") {
  const crest = clanCatalog.find((entry) => entry.id === crestId);
  const element = document.createElement("span");
  element.className = className;
  const symbols = {
    wolf: "W", swords: "⚔", sun_emblem: "☀", crown_emblem: "♛", hammer: "H",
    crystal: "◆", eagle: "A", moon: "◐", flame: "F", eye: "◉",
    axe: "A", skull: "☠", lightning: "ϟ", tower: "T", serpent: "S",
    trident: "ψ", leaf: "L", anchor: "⚓", star_north: "★", dragon: "D",
    feather: "F", horns: "Y", hourglass: "⌛", bow: "↗", claws: "X",
    gear: "G", compass: "✥", infinity_rune: "∞", mountain: "▲", key: "⚿"
  };
  const shapes = {
    banner_v: "50,0 92,12 84,78 50,100 16,78 8,12",
    banner_triple: "50,0 88,10 78,62 50,100 22,62 12,10",
    medallion_sun: "50,4 68,10 82,24 96,50 82,76 68,90 50,96 32,90 18,76 4,50 18,24 32,10",
    medallion_laurel: "50,2 78,14 94,38 94,62 78,86 50,98 22,86 6,62 6,38 22,14",
    crowned: "50,0 64,12 78,4 84,28 96,26 88,82 50,100 12,82 4,26 16,28 22,4 36,12",
    winged: "50,8 62,18 76,14 82,34 98,42 88,68 70,72 50,96 30,72 12,68 2,42 18,34 24,14 38,18",
    hexagon: "50,2 86,20 86,78 50,98 14,78 14,20",
    diamond: "50,0 86,50 50,100 14,50",
    octagram: "50,0 62,36 100,50 64,62 50,100 38,64 0,50 36,38",
    triangle_rune: "50,4 94,88 6,88"
  };
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("aria-hidden", "true");
  const polygon = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
  polygon.setAttribute("points", shapes[crest?.base] || shapes.hexagon);
  polygon.setAttribute("class", "clan-crest-shape");
  const ring = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
  ring.setAttribute("points", polygon.getAttribute("points"));
  ring.setAttribute("class", "clan-crest-ring");
  const emblem = document.createElementNS("http://www.w3.org/2000/svg", "text");
  emblem.setAttribute("x", "50");
  emblem.setAttribute("y", "63");
  emblem.setAttribute("text-anchor", "middle");
  emblem.setAttribute("class", "clan-crest-emblem");
  emblem.textContent = symbols[crest?.emblem] || "✦";
  svg.append(polygon, ring, emblem);
  element.replaceChildren(svg);
  element.title = crest ? `${crest.name} · ${crest.category}` : t("clanCrest");
  element.setAttribute("aria-label", element.title);
  return element;
}

function renderClans() {
  const list = $("#clans-list");
  const content = $("#clan-own-content");
  const prompt = $("#clan-create-prompt");
  const browser = $("#clans-browser");
  const ownPanel = $("#clan-own-panel");
  const navigation = $("#clan-tabs");
  const crestSelect = $("#clan-create-crest");
  if (!list || !content || !prompt || !browser || !ownPanel || !navigation) return;
  const clan = clanData.ownClan;
  if (!clan && ["overview", "members", "management", "shop", "battle"].includes(activeClansTab)) {
    activeClansTab = "discover";
  }
  const clanTabs = [
    ["discover", t("clanDiscover")],
    ...(clan ? [
      ["overview", t("clanOverview")],
      ["members", t("clanMembers")],
      ...(clan.isLeader ? [["management", t("clanManagement")]] : []),
      ["shop", t("clanShop")],
      ["battle", t("clanBattle")]
    ] : []),
    ["ranking", t("clanWeeklyRanking")]
  ];
  navigation.replaceChildren(...clanTabs.map(([tab, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.id = `clan-tab-${tab}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", tab === "discover" ? "clans-browser" : "clan-own-panel");
    button.setAttribute("aria-selected", String(activeClansTab === tab));
    button.tabIndex = activeClansTab === tab ? 0 : -1;
    button.dataset.clanTab = tab;
    button.textContent = label;
    return button;
  }));
  if (activeClansTab !== "discover") {
    ownPanel.setAttribute("aria-labelledby", `clan-tab-${activeClansTab}`);
  }
  browser.hidden = activeClansTab !== "discover";
  ownPanel.hidden = activeClansTab === "discover";
  prompt.hidden = Boolean(clan);
  if (crestSelect && !crestSelect.options.length && clanCatalog.length) {
    crestSelect.replaceChildren(...clanCatalog.map((crest) => {
      const option = document.createElement("option");
      option.value = String(crest.id);
      option.textContent = `${crest.name} · ${crest.category}`;
      return option;
    }));
  }
  if (!clanData.clans.length) {
    const empty = document.createElement("p");
    empty.className = "inbox-empty";
    empty.textContent = t("clanEmpty");
    list.replaceChildren(empty);
  } else {
    list.replaceChildren(...clanData.clans.map((clan) => {
      const card = document.createElement("article");
      card.className = "clan-entry";
      card.append(clanCrestElement(clan.crestId));
      const copy = document.createElement("div");
      copy.className = "clan-entry-copy";
      const title = document.createElement("strong");
      title.textContent = clan.name;
      const summary = document.createElement("small");
      summary.textContent =
        `${clanAccessLabel(clan.access)} · ${t("clanMemberCount").replace("{count}", clan.memberCount)} · ${clan.trophies} ${t("rankedTrophies")}`;
      copy.append(title, summary);
      const description = document.createElement("small");
      description.textContent = clan.description || t("clanNoDescription");
      copy.append(description);
      card.append(copy);
      const actions = document.createElement("div");
      actions.className = "clan-entry-actions";
      const like = document.createElement("button");
      like.className = "small-button";
      like.type = "button";
      like.textContent = `${clan.likedByViewer ? "♥" : "♡"} ${clan.likes || 0}`;
      like.dataset.clanLike = clan.id;
      const join = document.createElement("button");
      join.className = "small-button";
      join.type = "button";
      const alreadyMember = clanData.ownClan?.id === clan.id || clan.isMember;
      const unavailable = clan.access === "closed" || clan.memberCount >= 200;
      join.disabled = alreadyMember || unavailable || Boolean(clanData.ownClan);
      join.textContent = alreadyMember ? t("clanOwn") :
        unavailable ? (clan.access === "closed" ? t("clanClosed") : t("clanFull")) :
          clan.access === "approval" ? t("clanRequestJoin") : t("clanJoin");
      if (!alreadyMember && !unavailable && !clanData.ownClan) {
        join.dataset.clanJoin = clan.id;
      }
      if (clanData.ownClan?.isLeader && clanData.ownClan.id !== clan.id) {
        const propose = document.createElement("button");
        propose.className = "small-button";
        propose.type = "button";
        propose.dataset.clanPropose = clan.id;
        propose.textContent = t("clanRealNegotiation");
        actions.append(propose);
      }
      actions.append(like, join);
      card.append(actions);
      return card;
    }));
  }

  if (!clan) {
    content.replaceChildren();
    if (activeClansTab === "ranking") {
      renderClanRankingPanel(content);
    }
    return;
  }
  const crest = clanCrestElement(clan.crestId);
  const members = Array.isArray(clan.members) ? clan.members : [];
  const requests = Array.isArray(clan.joinRequests) ? clan.joinRequests : [];
  const isLeader = clan.isLeader === true;
  const summary = document.createElement("div");
  summary.className = "clan-own-summary";
  summary.append(crest);
  const summaryCopy = document.createElement("div");
  summaryCopy.className = "clan-own-summary-copy";
  const name = document.createElement("strong");
  name.textContent = clan.name;
  name.title = `${t("clanMemberCount").replace("{count}", clan.memberCount)} · ${clan.trophies} ${t("rankedTrophies")} · ${t("clanLeader")}: ${members.find((member) => member.role === "leader")?.username || "-"}`;
  const stats = document.createElement("small");
  stats.textContent = `${clan.trophies} ${t("rankedTrophies")} · ${t("clanMemberCount").replace("{count}", clan.memberCount)} · ${(clan.guildCoins || 0).toLocaleString(language)} ${t("clanGuildCoinLabel")}`;
  summaryCopy.append(name, stats);
  summary.append(summaryCopy);
  content.replaceChildren(summary);

  const description = document.createElement("p");
  description.className = "section-copy";
  description.textContent = clan.description || t("clanNoDescription");
  if (activeClansTab === "overview") {
    content.append(description);
    const overview = document.createElement("div");
    overview.className = "clan-overview-grid";
    for (const [label, value] of [
      [t("clanOverviewMembers"), t("clanMemberCount").replace("{count}", String(clan.memberCount))],
      [t("clanOverviewTrophies"), clan.trophies.toLocaleString(language)],
      [t("clanOverviewVault"), (clan.guildCoins || 0).toLocaleString(language)],
      [t("clanOverviewBalance"), (clan.guildBalance || 0).toLocaleString(language)]
    ]) {
      const card = document.createElement("article");
      card.className = "clan-overview-stat";
      const title = document.createElement("small");
      title.textContent = label;
      const amount = document.createElement("strong");
      amount.textContent = value;
      card.append(title, amount);
      overview.append(card);
    }
    content.append(overview);
    const actions = document.createElement("div");
    actions.className = "clan-overview-actions";
    for (const [tab, label] of [
      ["members", t("clanMembers")],
      ["shop", t("clanShop")],
      ["battle", t("clanBattle")]
    ]) {
      const button = document.createElement("button");
      button.className = "small-button";
      button.type = "button";
      button.dataset.clanTab = tab;
      button.textContent = label;
      actions.append(button);
    }
    content.append(actions);
    return;
  }

  if (activeClansTab === "shop") {
    renderClanShop(content, clan);
    return;
  }
  if (activeClansTab === "battle") {
    renderClanBattlePanel(content, clan);
    return;
  }
  if (activeClansTab === "ranking") {
    renderClanRankingPanel(content);
    return;
  }
  if (activeClansTab === "members") {
    renderClanMembers(content, members, requests, isLeader);
    return;
  }
  if (activeClansTab !== "management") return;
  if (!isLeader) return;
  const managementHeading = document.createElement("h3");
  managementHeading.textContent = t("clanManagement");
  const managementGrid = document.createElement("div");
  managementGrid.className = "clan-management-grid";
  content.append(managementHeading, managementGrid);
  const createManagementCard = (title, wide = false) => {
    const section = document.createElement("section");
    section.className = `clan-management-card${wide ? " is-wide" : ""}`;
    const heading = document.createElement("h4");
    heading.textContent = title;
    section.append(heading);
    managementGrid.append(section);
    return section;
  };
  const negotiationSection = createManagementCard(t("clanManagementNegotiation"), true);
  const aiSection = createManagementCard(t("clanManagementAi"));
  const treasurySection = createManagementCard(t("clanManagementTreasury"));
  const settingsSection = createManagementCard(t("clanManagementSettings"));
  {
    const realNegotiation = document.createElement("form");
    realNegotiation.className = "clan-settings-form";
    realNegotiation.id = "clan-real-negotiation-form";
    const sellerSelect = document.createElement("select");
    sellerSelect.name = "sellerClanId";
    for (const other of clanData.clans) {
      if (other.id === clan.id || other.acquiredBy) continue;
      const option = document.createElement("option");
      option.value = other.id;
      option.textContent = `${other.name} · ${other.trophies} ${t("rankedTrophies")}`;
      sellerSelect.append(option);
    }
    const offerAmount = document.createElement("input");
    offerAmount.name = "amount";
    offerAmount.type = "number";
    offerAmount.min = "1";
    offerAmount.max = "1000000000";
    offerAmount.required = true;
    offerAmount.placeholder = t("clanOfferAmount");
    const offerMessage = document.createElement("input");
    offerMessage.name = "message";
    offerMessage.type = "text";
    offerMessage.maxLength = 500;
    offerMessage.placeholder = t("clanOfferMessage");
    const sendOffer = document.createElement("button");
    sendOffer.className = "small-button";
    sendOffer.type = "submit";
    sendOffer.textContent = t("clanSendOffer");
    realNegotiation.append(sellerSelect, offerAmount, offerMessage, sendOffer);
    realNegotiation.addEventListener("submit", (event) => {
      event.preventDefault();
      void submitClanSaleOffer(realNegotiation);
    });
    negotiationSection.append(realNegotiation);

    for (const offer of clan.saleOffers || []) {
      if (!["open", "counter"].includes(offer.status)) continue;
      const card = document.createElement("article");
      card.className = "clan-management-offer";
      const copy = document.createElement("strong");
      copy.textContent = `${offer.buyerClanName || t("clanOwn")} · ${offer.amount.toLocaleString(language)} Néonitas · ${
        offer.status === "counter" ? t("clanOfferStatusCounter") : t("clanOfferStatusOpen")}`;
      card.append(copy);
      if (offer.messages?.length) {
        const history = document.createElement("small");
        history.textContent = offer.messages.map((entry) => `${entry.senderName}: ${entry.text}`).join(" | ");
        card.append(history);
      }
      const isSeller = clan.leaderUid === account.cloudUid;
      const isBuyerCounter = offer.status === "counter" && offer.buyerLeaderUid === account.cloudUid;
      if (isSeller) {
        const accept = document.createElement("button");
        accept.className = "small-button";
        accept.dataset.clanSaleOfferAction = "accept";
        accept.dataset.clanSaleOfferId = offer.id;
        accept.textContent = t("clanOfferAccept");
        const decline = document.createElement("button");
        decline.className = "small-button";
        decline.dataset.clanSaleOfferAction = "decline";
        decline.dataset.clanSaleOfferId = offer.id;
        decline.textContent = t("clanOfferDecline");
        const counter = document.createElement("button");
        counter.className = "small-button";
        counter.dataset.clanSaleOfferAction = "counter";
        counter.dataset.clanSaleOfferId = offer.id;
        counter.textContent = t("clanOfferCounter");
        card.append(accept, decline, counter);
      } else if (isBuyerCounter) {
        const accept = document.createElement("button");
        accept.className = "small-button";
        accept.dataset.clanSaleOfferAction = "accept";
        accept.dataset.clanSaleOfferId = offer.id;
        accept.textContent = t("clanOfferAccept");
        card.append(accept);
      }
      const messageForm = document.createElement("form");
      messageForm.className = "clan-settings-form";
      const messageInput = document.createElement("input");
      messageInput.name = "message";
      messageInput.placeholder = t("clanOfferMessage");
      messageInput.required = true;
      const messageSend = document.createElement("button");
      messageSend.className = "small-button";
      messageSend.type = "submit";
      messageSend.textContent = t("clanOfferSendMessage");
      messageForm.append(messageInput, messageSend);
      messageForm.addEventListener("submit", (event) => {
        event.preventDefault();
        void respondClanSaleOffer(offer.sellerClanId || clan.id, offer.id, "message", null, messageInput.value);
      });
      card.append(messageForm);
      negotiationSection.append(card);
    }

    const hiredAi = document.createElement("button");
    hiredAi.className = "small-button";
    hiredAi.type = "button";
    hiredAi.dataset.clanHireAi = "";
    hiredAi.disabled = clan.hiredAi >= 15;
    hiredAi.textContent = clan.hiredAi >= 15 ? t("clanAiHired") : t("clanHireAi");
    aiSection.append(hiredAi);

    const chat = document.createElement("form");
    chat.className = "clan-settings-form";
    chat.id = "clan-ai-chat-form";
    const chatHeading = document.createElement("h4");
    chatHeading.textContent = t("clanAiChat");
    const aiChatSelect = document.createElement("select");
    aiChatSelect.name = "aiId";
    const aiChatMarket = clanAiMarketCache.clanId === clan.id ? clanAiMarketCache.clans : [];
    for (const ai of aiChatMarket) {
      const option = document.createElement("option");
      option.value = ai.id;
      option.textContent = ai.name;
      aiChatSelect.append(option);
    }
    const chatMessage = document.createElement("input");
    chatMessage.name = "message";
    chatMessage.type = "text";
    chatMessage.maxLength = 500;
    chatMessage.required = true;
    chatMessage.placeholder = t("clanAiChatPlaceholder");
    const chatSend = document.createElement("button");
    chatSend.className = "small-button";
    chatSend.type = "submit";
    chatSend.textContent = t("clanAiSend");
    const chatStatus = document.createElement("p");
    chatStatus.className = "inline-status";
    chat.addEventListener("submit", (event) => {
      event.preventDefault();
      void (async () => {
        const data = new FormData(chat);
        try {
          const response = await cloudRequest(`/api/clans/${encodeURIComponent(clan.id)}/chat`, {
            method: "POST",
            body: { aiId: data.get("aiId"), message: data.get("message") }
          });
          chatStatus.textContent = `${response.aiName}: ${response.reply}`;
        } catch (error) {
          chatStatus.textContent = error.message;
        }
      })();
    });
    chat.append(chatHeading, aiChatSelect, chatMessage, chatSend, chatStatus);
    aiSection.append(chat);

    const negotiation = document.createElement("form");
    negotiation.className = "clan-settings-form";
    negotiation.id = "clan-ai-offer-form";
    const aiSelect = document.createElement("select");
    aiSelect.name = "aiId";
    const aiMarket = clanAiMarketCache.clanId === clan.id ? clanAiMarketCache.clans : [];
    for (const ai of aiMarket) {
      const option = document.createElement("option");
      option.value = ai.id;
      option.textContent = `${ai.name} · ${t("clanAiAsking").replace("{amount}", ai.asking.toLocaleString(language))}`;
      aiSelect.append(option);
    }
    const offer = document.createElement("input");
    offer.name = "amount";
    offer.type = "number";
    offer.min = "1";
    offer.max = "1000000000";
    offer.required = true;
    offer.placeholder = t("clanAiOfferPlaceholder");
    const submitOffer = document.createElement("button");
    submitOffer.className = "small-button";
    submitOffer.type = "submit";
    submitOffer.textContent = t("clanAiOfferAction");
    negotiation.append(aiSelect, offer, submitOffer);
    aiSection.append(negotiation);
    for (const pendingOffer of clan.aiOffers || []) {
      if (pendingOffer.status !== "counter" || pendingOffer.expiresAt <= Date.now()) continue;
      const accept = document.createElement("button");
      accept.className = "small-button";
      accept.type = "button";
      accept.dataset.clanAcceptAiOffer = pendingOffer.id;
      accept.dataset.clanAiId = pendingOffer.aiId;
      accept.textContent = t("clanAiCounterAccept")
        .replace("{name}", pendingOffer.aiName)
        .replace("{amount}", pendingOffer.amount.toLocaleString(language));
      aiSection.append(accept);
    }
    const distribute = document.createElement("form");
    distribute.className = "clan-settings-form";
    distribute.id = "clan-distribute-form";
    const target = document.createElement("select");
    target.name = "uid";
    for (const member of clan.members || []) {
      const option = document.createElement("option");
      option.value = member.uid;
      option.textContent = member.username;
      target.append(option);
    }
    const amount = document.createElement("input");
    amount.name = "amount";
    amount.type = "number";
    amount.min = "1";
    amount.max = String(Math.max(1, clan.guildCoins || 0));
    amount.required = true;
    amount.placeholder = t("clanAmountPlaceholder");
    const distributeButton = document.createElement("button");
    distributeButton.className = "small-button";
    distributeButton.type = "submit";
    distributeButton.textContent = t("clanDistribute");
    distribute.append(target, amount, distributeButton);
    treasurySection.append(distribute);
    if (clanAiMarketCache.clanId !== clan.id && clanAiMarketLoadingFor !== clan.id) {
      void loadClanAiMarket(clan.id);
    }

    const settings = document.createElement("form");
    settings.className = "clan-settings-form";
    settings.id = "clan-settings-form";
    const nameLabel = document.createElement("label");
    nameLabel.textContent = t("clanName");
    const nameInput = document.createElement("input");
    nameInput.name = "name";
    nameInput.type = "text";
    nameInput.minLength = 3;
    nameInput.maxLength = 24;
    nameInput.required = true;
    nameInput.value = clan.name;
    nameLabel.append(nameInput);
    const nameHint = document.createElement("small");
    nameHint.textContent = t("clanNameEditHint");
    const descriptionLabel = document.createElement("label");
    descriptionLabel.textContent = t("clanDescription");
    const descriptionInput = document.createElement("textarea");
    descriptionInput.name = "description";
    descriptionInput.maxLength = 200;
    descriptionInput.value = clan.description || "";
    descriptionLabel.append(descriptionInput);
    const crestLabel = document.createElement("label");
    crestLabel.textContent = t("clanCrest");
    const crestInput = document.createElement("select");
    crestInput.name = "crestId";
    crestInput.replaceChildren(...clanCatalog.map((entry) => {
      const option = document.createElement("option");
      option.value = String(entry.id);
      option.textContent = `${entry.name} · ${entry.category}`;
      option.selected = entry.id === clan.crestId;
      return option;
    }));
    crestLabel.append(crestInput);
    const accessLabel = document.createElement("label");
    accessLabel.textContent = t("clanAccess");
    const accessInput = document.createElement("select");
    accessInput.name = "access";
    for (const [value, label] of [
      ["public", t("clanPublic")],
      ["approval", t("clanApproval")],
      ["closed", t("clanClosed")]
    ]) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      option.selected = value === clan.access;
      accessInput.append(option);
    }
    accessLabel.append(accessInput);
    const save = document.createElement("button");
    save.className = "neon-button cyan";
    save.type = "submit";
    save.textContent = t("clanSaveSettings");
    settings.addEventListener("submit", (event) => void submitClanSettings(event));
    settings.append(nameLabel, nameHint, descriptionLabel, crestLabel, accessLabel, save);
    settingsSection.append(settings);
  }
}

function renderClanMembers(content, members, requests, isLeader) {
  const memberSection = document.createElement("section");
  memberSection.className = "clan-own-section";
  const memberHeading = document.createElement("h3");
  memberHeading.textContent = t("clanMembers");
  const memberList = document.createElement("div");
  memberList.className = "clan-member-list";
  memberList.replaceChildren(...members.map((member) => {
    const item = document.createElement("div");
    item.className = "clan-member-entry";
    const identity = document.createElement("strong");
    identity.textContent = member.username;
    const role = document.createElement("small");
    role.textContent = member.role === "leader" ? t("clanLeader") : t("clanMember");
    item.append(identity, role);
    return item;
  }));
  memberSection.append(memberHeading, memberList);
  content.append(memberSection);

  if (isLeader) {
    const requestSection = document.createElement("section");
    requestSection.className = "clan-own-section";
    const heading = document.createElement("h3");
    heading.textContent = t("clanRequests");
    const requestList = document.createElement("div");
    requestList.className = "clan-request-list";
    if (!requests.length) {
      const empty = document.createElement("p");
      empty.className = "inbox-empty";
      empty.textContent = t("clanNoRequests");
      requestList.append(empty);
    } else {
      requestList.replaceChildren(...requests.map((request) => {
        const item = document.createElement("div");
        item.className = "clan-member-entry";
        const identity = document.createElement("strong");
        identity.textContent = request.username;
        const actions = document.createElement("div");
        actions.className = "clan-member-actions";
        for (const [action, label] of [["accept", t("clanAccept")], ["decline", t("clanDecline")]]) {
          const button = document.createElement("button");
          button.className = "small-button";
          button.type = "button";
          button.dataset.clanRequestAction = action;
          button.dataset.clanRequestUid = request.uid;
          button.textContent = label;
          actions.append(button);
        }
        item.append(identity, actions);
        return item;
      }));
    }
    requestSection.append(heading, requestList);
    content.append(requestSection);
  } else {
    const leave = document.createElement("button");
    leave.className = "small-button";
    leave.type = "button";
    leave.dataset.clanLeave = "";
    leave.textContent = t("clanLeave");
    content.append(leave);
  }
}

function renderClanShop(content, clan) {
  const heading = document.createElement("h3");
  heading.textContent = t("clanShopTitle");
  const balance = document.createElement("p");
  balance.className = "section-copy";
  balance.textContent = `${t("clanYourBalance").replace("{amount}", (clan.guildBalance || 0).toLocaleString(language))} · ${t("clanVaultBalance").replace("{amount}", (clan.guildCoins || 0).toLocaleString(language))}`;
  content.append(heading, balance);
  for (const crest of clanCatalog) {
    if ((clan.ownedCrests || []).includes(crest.id)) continue;
    const button = document.createElement("button");
    button.className = "small-button";
    button.type = "button";
    button.dataset.clanBuyCrest = String(crest.id);
    button.textContent = t("clanBuyCrest").replace("{name}", crest.name);
    content.append(button);
  }
  const skins = document.createElement("button");
  skins.className = "small-button";
  skins.type = "button";
  skins.dataset.clanBuySkins = "";
  skins.disabled = clan.guildSkins;
  skins.textContent = clan.guildSkins ? t("clanSkinPackBought") : t("clanBuySkinPack");
  content.append(skins);
  for (const type of ["attack", "defense", "health", "fireRate"]) {
    const line = document.createElement("div");
    line.className = "clan-member-entry clan-shop-upgrade";
    const label = document.createElement("strong");
    const names = {
      attack: t("clanUpgradeAttack"), defense: t("clanUpgradeDefense"),
      health: t("clanUpgradeHealth"), fireRate: t("clanUpgradeFireRate")
    };
    label.textContent = `${names[type]} · ${t("clanUpgradeLevel")
      .replace("{level}", String(clan.upgrades?.[type] || 1))
      .replace("{cards}", String(clan.cards?.[type] || 0))}`;
    const quantityLabel = document.createElement("label");
    quantityLabel.className = "clan-card-quantity";
    quantityLabel.textContent = t("clanCardQuantity");
    const quantity = document.createElement("input");
    quantity.type = "number";
    quantity.min = "1";
    quantity.max = "100";
    quantity.step = "1";
    quantity.value = "1";
    quantity.required = true;
    quantity.dataset.clanCardQuantity = "";
    quantity.setAttribute("aria-label", t("clanCardQuantity"));
    quantityLabel.append(quantity);
    const buy = document.createElement("button");
    buy.className = "small-button";
    buy.type = "button";
    buy.dataset.clanBuyCards = type;
    buy.textContent = t("clanUpgradeCard");
    const upgrade = document.createElement("button");
    upgrade.className = "small-button";
    upgrade.type = "button";
    upgrade.dataset.clanUpgrade = type;
    const required = 3 ** ((clan.upgrades?.[type] || 1) - 1);
    upgrade.disabled = (clan.upgrades?.[type] || 1) >= 25 || (clan.cards?.[type] || 0) < required;
    upgrade.textContent = (clan.upgrades?.[type] || 1) >= 25
      ? t("clanUpgradeMax")
      : t("clanUpgradeNext").replace("{count}", String(required));
    line.append(label, quantityLabel, buy, upgrade);
    content.append(line);
  }
}

function renderClanBattlePanel(content, clan) {
  const heading = document.createElement("h3");
  heading.textContent = t("clanBattleTitle");
  const details = document.createElement("p");
  details.className = "section-copy";
  details.textContent = clanBattleSnapshot?.scheduled
    ? t("clanBattleSchedule").replace("{start}", new Intl.DateTimeFormat(language, {
      timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit"
    }).format(clanBattleSnapshot.scheduled.startsAt)).replace("{end}", new Intl.DateTimeFormat(language, {
      timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit"
    }).format(clanBattleSnapshot.scheduled.endsAt))
    : t("clanBattleHint");
  content.append(heading, details);
  const refresh = document.createElement("button");
  refresh.className = "small-button";
  refresh.type = "button";
  refresh.dataset.clanRefreshBattle = "";
  refresh.textContent = t("clanBattleRefresh");
  content.append(refresh);
  const upgrades = clan.preparedUpgrades || clan.upgrades || {};
  const healthLevel = upgrades.health || 1;
  const maxHealth = Math.round(4000 * (1 + (healthLevel - 1) * 0.1));
  const arena = document.createElement("div");
  arena.className = `clan-battle-arena${clanBattleSnapshot?.now >= clanBattleSnapshot?.scheduled?.startsAt &&
    clanBattleSnapshot?.now < clanBattleSnapshot?.scheduled?.endsAt ? " is-active" : ""}`;
  const ship = document.createElement("div");
  ship.className = `clan-battle-ship${clan.guildSkins ? " is-gold" : ""}`;
  const shipCrest = clanCrestElement(clan.crestId, "clan-battle-ship-crest");
  const shipTrophies = document.createElement("strong");
  shipTrophies.textContent = String(clan.trophies || 0);
  ship.append(shipCrest, shipTrophies);
  const shipHealth = document.createElement("progress");
  shipHealth.className = "clan-health-bar";
  shipHealth.max = maxHealth;
  shipHealth.value = maxHealth;
  shipHealth.setAttribute("aria-label", t("clanShipHealth"));
  const enemy = document.createElement("div");
  enemy.className = "clan-battle-enemy";
  enemy.setAttribute("aria-label", t("clanEnemyLosango"));
  const enemyHealth = document.createElement("progress");
  enemyHealth.className = "clan-health-bar enemy";
  enemyHealth.max = 4000;
  enemyHealth.value = 4000;
  enemyHealth.setAttribute("aria-label", t("clanEnemyHealth"));
  const arenaLabel = document.createElement("small");
  arenaLabel.textContent = clanBattleSnapshot?.battle
    ? t("clanBattleDone")
    : arena.classList.contains("is-active") ? t("clanBattleActive") : t("clanBattlePreparing");
  arena.append(ship, enemy, arenaLabel);
  if (!clanBattleSnapshot?.battle) arena.append(shipHealth, enemyHealth);
  content.append(arena);
  const prepare = document.createElement("form");
  prepare.className = "clan-settings-form";
  prepare.id = "clan-prepare-form";
  for (const type of ["attack", "defense", "health", "fireRate"]) {
    const label = document.createElement("label");
    const names = {
      attack: t("clanUpgradeAttack"), defense: t("clanUpgradeDefense"),
      health: t("clanUpgradeHealth"), fireRate: t("clanUpgradeFireRate")
    };
    label.textContent = `${names[type]} `;
    const select = document.createElement("select");
    select.name = type;
    const max = clan.upgrades?.[type] || 1;
    for (let level = 1; level <= max; level += 1) {
      const option = document.createElement("option");
      option.value = String(level);
      option.textContent = t("clanLevelOption").replace("{level}", String(level));
      option.selected = level === (clan.preparedUpgrades?.[type] || max);
      select.append(option);
    }
    label.append(select);
    prepare.append(label);
  }
  const save = document.createElement("button");
  save.className = "small-button";
  save.type = "submit";
  save.textContent = t("clanPrepareDefense");
  prepare.append(save);
  content.append(prepare);
  if (clanBattleSnapshot?.battle && clan.battleResult) {
    const shipBar = document.createElement("progress");
    shipBar.className = "clan-health-bar";
    shipBar.max = clan.battleResult.maxHealth;
    shipBar.value = clan.battleResult.shipHealth;
    shipBar.setAttribute("aria-label", t("clanShipHealth"));
    const enemyBar = document.createElement("progress");
    enemyBar.className = "clan-health-bar enemy";
    enemyBar.max = clan.battleResult.enemyMaxHealth;
    enemyBar.value = clan.battleResult.enemyHealth;
    enemyBar.setAttribute("aria-label", t("clanEnemyHealth"));
    const result = document.createElement("p");
    result.className = "section-copy";
    result.textContent = `${clan.battleResult.defended ? t("clanBattleVictory") : t("clanBattleDamage")} · ${t("clanShipLabel")} ${clan.battleResult.shipHealth}/${clan.battleResult.maxHealth} HP · ${t("clanEnemyLabel")} ${clan.battleResult.enemyHealth}/${clan.battleResult.enemyMaxHealth} HP · +${clan.battleResult.rewardTrophies} ${t("rankedTrophies")}`;
    content.append(shipBar, enemyBar, result);
    const claim = document.createElement("button");
    claim.className = "neon-button cyan";
    claim.type = "button";
    claim.dataset.clanClaimDrop = "";
    claim.disabled = clanBattleSnapshot?.canClaim === false;
    claim.textContent = claim.disabled ? t("clanDropClaimed") : t("clanClaimDrop");
    content.append(claim);
  }
}

async function renderClanRankingPanel(content) {
  const heading = document.createElement("h3");
  heading.textContent = t("clanWeeklyRanking");
  content.append(heading);
  if (!clanData.ownClan) {
    const back = document.createElement("button");
    back.className = "small-button";
    back.type = "button";
    back.dataset.clanTab = "discover";
    back.textContent = t("clanBackDiscovery");
    content.append(back);
  }
  try {
    const data = await cloudRequest("/api/clans/ranking");
    if (!$("#screen-clans").hidden) {
      const list = document.createElement("ol");
      list.className = "clan-ranking-list";
      list.setAttribute("aria-label", t("clanWeeklyRanking"));
      for (const [index, row] of (data.ranking || []).entries()) {
        const item = document.createElement("li");
        item.className = "clan-ranking-card";
        const place = document.createElement("span");
        place.className = "clan-ranking-place";
        place.textContent = String(index + 1);
        const details = document.createElement("div");
        details.className = "clan-ranking-details";
        const name = document.createElement("strong");
        name.textContent = row.name;
        const meta = document.createElement("small");
        meta.textContent = `${row.trophies.toLocaleString(language)} ${t("rankedTrophies")}`;
        if (row.eligible === false) {
          meta.textContent += ` · ${t("clanRankingNeedMembers")}`;
        }
        details.append(name, meta);
        item.append(place, details);
        if (row.ai) {
          const badge = document.createElement("span");
          badge.className = "clan-ranking-badge";
          badge.textContent = t("clanAiLabel");
          item.append(badge);
        }
        list.append(item);
      }
      content.append(list);
      if (data.rewards?.length) {
        const rewards = document.createElement("div");
        rewards.className = "clan-ranking-rewards";
        for (const reward of data.rewards) {
          const item = document.createElement("article");
          item.className = "clan-ranking-reward";
          const place = document.createElement("span");
          place.textContent = t("clanRankingPlace")
            .replace("{place}", language === "en"
              ? ["1st", "2nd", "3rd", "4th", "5th"][reward.place - 1] || `${reward.place}th`
              : String(reward.place));
          const amount = document.createElement("strong");
          amount.textContent = `${reward.amount.toLocaleString(language)} ${t("clanGuildCoinLabel")}`;
          item.append(place, amount);
          rewards.append(item);
        }
        content.append(rewards);
      }
    }
  } catch (error) {
    const status = document.createElement("p");
    status.className = "inline-status";
    status.textContent = error.message;
    content.append(status);
  }
}

async function loadClanAiMarket(clanId) {
  if (clanAiMarketCache.clanId === clanId || clanAiMarketLoadingFor === clanId) return;
  clanAiMarketLoadingFor = clanId;
  try {
    const response = await cloudRequest(`/api/clans/${encodeURIComponent(clanId)}/ai-market`);
    if (clanData.ownClan?.id !== clanId) return;
    clanAiMarketCache = { clanId, clans: response.clans || [] };
    if (activeClansTab === "management") renderClans();
  } catch (error) {
    $("#clans-status").textContent = error.message;
  } finally {
    if (clanAiMarketLoadingFor === clanId) clanAiMarketLoadingFor = "";
  }
}

async function submitClanSaleOffer(form) {
  const data = new FormData(form);
  const sellerClanId = data.get("sellerClanId");
  if (!sellerClanId) return;
  try {
    await cloudRequest(`/api/clans/${encodeURIComponent(sellerClanId)}/sale-offers`, {
      method: "POST",
      body: {
        amount: Number(data.get("amount")),
        message: data.get("message")
      }
    });
    form.reset();
    await loadClans({ silent: true });
    showToast(t("clanSendOffer"));
  } catch (error) {
    $("#clans-status").textContent = error.message;
  }
}

async function respondClanSaleOffer(
  sellerClanId, offerId, action, amount = null, message = "", spendConfirmed = false
) {
  const offer = clanData.ownClan?.saleOffers?.find((entry) => entry.id === offerId);
  const buyerAcceptingCounter = action === "accept" && offer?.status === "counter" &&
    offer.buyerLeaderUid === account?.cloudUid;
  if (buyerAcceptingCounter && !spendConfirmed) {
    openSpendConfirmation({
      title: t("clanOfferAccept"),
      description: t("spendDescription"),
      currency: "clanVault",
      amount: offer.amount,
      onConfirm: () => respondClanSaleOffer(
        sellerClanId, offerId, action, amount, message, true
      )
    });
    return;
  }
  if (buyerAcceptingCounter &&
    (!Number.isSafeInteger(offer.amount) || (clanData.ownClan?.guildCoins || 0) < offer.amount)) {
    showToast(t("spendInsufficient"));
    return false;
  }
  try {
    await cloudRequest(`/api/clans/${encodeURIComponent(sellerClanId)}/sale-offers/${encodeURIComponent(offerId)}`, {
      method: "POST",
      body: { action, amount, message }
    });
    await loadClans({ silent: true });
    return true;
  } catch (error) {
    $("#clans-status").textContent = error.message;
    return false;
  }
}

async function refreshClanBattle() {
  const clan = clanData.ownClan;
  if (!clan) return;
  try {
    const response = await cloudRequest(`/api/clans/${encodeURIComponent(clan.id)}/battle`);
    clanBattleSnapshot = response;
    clan.battleResult = response.battle;
    clan.preparedUpgrades = response.preparedUpgrades;
    renderClans();
  } catch (error) {
    $("#clans-status").textContent = error.message;
  }
}

async function performClanShop(item, values = {}, spendConfirmed = false) {
  const clan = clanData.ownClan;
  if (!clan) return;
  const spend = item === "crest"
    ? { currency: "clanCoins", amount: 100, title: t("clanBuyCrest") }
    : item === "skins"
      ? { currency: "clanCoins", amount: 1500, title: t("clanBuySkinPack") }
      : item === "cards" && Number.isSafeInteger(values.quantity) && values.quantity > 0
        ? { currency: "clanCoins", amount: 25 * values.quantity, title: t("clanUpgradeCard") }
        : item === "upgrade" && ["attack", "defense", "health", "fireRate"].includes(values.type)
          ? {
            currency: `clanCards:${values.type}`,
            amount: 3 ** ((clan.upgrades?.[values.type] || 1) - 1),
            title: t("clanUpgradeNext").replace(
              "{count}", String(3 ** ((clan.upgrades?.[values.type] || 1) - 1))
            )
          }
          : null;
  if (!spend) return;
  if (!spendConfirmed) {
    openSpendConfirmation({
      title: spend.title,
      description: t("spendDescription"),
      currency: spend.currency,
      amount: spend.amount,
      onConfirm: () => performClanShop(item, values, true)
    });
    return;
  }
  try {
    const response = await cloudRequest(`/api/clans/${encodeURIComponent(clan.id)}/shop`, {
      method: "POST", body: { item, ...values }
    });
    if (response.clan && clanData.ownClan?.id === clan.id) {
      clanData.ownClan = {
        ...clanData.ownClan,
        ...response.clan,
        guildBalance: response.guildBalance ?? response.clan.guildBalance ?? clan.guildBalance,
        guildCoins: response.guildCoins ?? response.clan.guildCoins ?? clan.guildCoins
      };
      renderClans();
    }
    showToast(t("clanBuySuccess"));
    return true;
  } catch (error) {
    $("#clans-status").textContent = error.message;
    return false;
  }
}

async function hireClanAiPlayers(spendConfirmed = false) {
  const clan = clanData.ownClan;
  if (!clan || clan.hiredAi >= 15) return false;
  if (!spendConfirmed) {
    openSpendConfirmation({
      title: t("clanHireAi"),
      description: t("spendDescription"),
      currency: "coins",
      amount: 3000,
      onConfirm: () => hireClanAiPlayers(true)
    });
    return;
  }
  try {
    const result = await cloudRequest(`/api/clans/${encodeURIComponent(clan.id)}/hire-ai`, { method: "POST" });
    if (account && Number.isSafeInteger(result.coins)) {
      persistAccount({
        ...account,
        coins: result.coins,
        clanCoinsSpent: result.clanCoinsSpent
      });
    }
    await loadClans({ silent: true });
    showToast(t("clanAiHired"));
    return true;
  } catch (error) {
    $("#clans-status").textContent = error.message;
    return false;
  }
}

async function submitClanForm(form, path, body, successMessage, spendConfirmed = false) {
  const clan = clanData.ownClan;
  if (!clan) return;
  if (path === "/distribute" && !spendConfirmed) {
    openSpendConfirmation({
      title: t("clanDistributeHeading"),
      description: t("spendDescription"),
      currency: "clanVault",
      amount: body.amount,
      onConfirm: () => submitClanForm(form, path, body, successMessage, true)
    });
    return;
  }
  try {
    const result = await cloudRequest(`/api/clans/${encodeURIComponent(clan.id)}${path}`, { method: "POST", body });
    if (path === "/battle/claim" && clanBattleSnapshot) clanBattleSnapshot.canClaim = false;
    await loadClans({ silent: true });
    if (path === "/battle/claim" && Number.isSafeInteger(result.amount)) {
      showToast(t("clanClaimSuccess").replace("{amount}", String(result.amount)));
      renderClans();
    } else {
      showToast(successMessage);
    }
    return true;
  } catch (error) {
    $("#clans-status").textContent = error.message;
    return false;
  }
}

async function submitClanCreate(event, spendConfirmed = false) {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = form.querySelector('button[type="submit"]');
  const data = new FormData(form);
  if (!spendConfirmed) {
    openSpendConfirmation({
      title: t("clanCreateDialog"),
      description: t("spendDescription"),
      currency: "coins",
      amount: 1500,
      onConfirm: () => submitClanCreate({
        currentTarget: form,
        preventDefault() {}
      }, true)
    });
    return;
  }
  submit.disabled = true;
  $("#clan-create-status").textContent = "";
  try {
    const response = await cloudRequest("/api/clans", {
      method: "POST",
      body: {
        name: data.get("name"),
        description: data.get("description"),
        crestId: Number(data.get("crestId")),
        access: data.get("access")
      }
    });
    if (account && Number.isSafeInteger(response.coins)) {
      persistAccount({
        ...account,
        coins: response.coins,
        clanCoinsSpent: Number.isSafeInteger(response.clanCoinsSpent)
          ? response.clanCoinsSpent
          : account.clanCoinsSpent
      });
    }
    form.reset();
    $("#clan-create-dialog").close();
    activeClansTab = "overview";
    showToast(t("clanCreateSuccess"));
    await loadClans({ silent: true });
    return true;
  } catch (error) {
    $("#clan-create-status").textContent = error.message;
    return false;
  } finally {
    submit.disabled = false;
  }
}

async function submitClanSettings(event, spendConfirmed = false) {
  event.preventDefault();
  const clan = clanData.ownClan;
  if (!clan) return;
  const form = event.currentTarget;
  const submit = form.querySelector('button[type="submit"]');
  const data = new FormData(form);
  if (data.get("name") !== clan.name && !spendConfirmed) {
    openSpendConfirmation({
      title: t("clanNameEditHint"),
      description: t("spendDescription"),
      currency: "clanCoins",
      amount: 50,
      onConfirm: () => submitClanSettings({
        preventDefault() {},
        currentTarget: form
      }, true)
    });
    return;
  }
  submit.disabled = true;
  $("#clans-status").textContent = "";
  try {
    await cloudRequest(`/api/clans/${encodeURIComponent(clan.id)}`, {
      method: "PUT",
      body: {
        name: data.get("name"),
        description: data.get("description"),
        crestId: Number(data.get("crestId")),
        access: data.get("access")
      }
    });
    await loadClans({ silent: true });
    showToast(t("clanSettingsSaved"));
    return true;
  } catch (error) {
    $("#clans-status").textContent = error.message;
    return false;
  } finally {
    submit.disabled = false;
  }
}

async function joinClanFromUi(clanId) {
  try {
    const result = await cloudRequest(`/api/clans/${encodeURIComponent(clanId)}/join`, { method: "POST" });
    await loadClans({ silent: true });
    if (!result.requested) {
      activeClansTab = "overview";
      renderClans();
    }
    showToast(result.requested ? t("clanRequestSent") : t("clanJoined"));
  } catch (error) {
    $("#clans-status").textContent = error.message;
  }
}

async function answerClanRequestFromUi(uid, action) {
  const clan = clanData.ownClan;
  if (!clan) return;
  try {
    await cloudRequest(`/api/clans/${encodeURIComponent(clan.id)}/requests/${encodeURIComponent(uid)}/${action}`, {
      method: "POST"
    });
    await loadClans({ silent: true });
  } catch (error) {
    $("#clans-status").textContent = error.message;
  }
}

async function leaveClanFromUi() {
  try {
    await cloudRequest("/api/clans/leave", { method: "POST" });
    activeClansTab = "discover";
    await loadClans({ silent: true });
    showToast(t("clanLeft"));
  } catch (error) {
    $("#clans-status").textContent = error.message;
  }
}

function createFriendRequestCard(request, withActions = false) {
  const card = document.createElement("article");
  card.className = "friend-entry";
  const copy = document.createElement("div");
  copy.className = "friend-entry-copy";
  const name = document.createElement("strong");
  name.textContent = request.username;
  const description = document.createElement("small");
  description.textContent = t("friendInboxRequest").replace("{username}", request.username);
  copy.append(name, description);
  card.append(copy);
  if (withActions) {
    const actions = document.createElement("div");
    actions.className = "friend-entry-actions";
    for (const action of ["accept", "decline"]) {
      const button = document.createElement("button");
      button.className = "small-button";
      button.type = "button";
      button.dataset.friendRequestAction = action;
      button.dataset.friendRequestId = request.id;
      button.textContent = t(action === "accept" ? "friendAccept" : "friendDecline");
      actions.append(button);
    }
    card.append(actions);
  }
  return card;
}

async function submitFriendSearch(event) {
  event.preventDefault();
  if (!account?.cloudUid) {
    $("#friends-status").textContent = t("cloudApiUnavailable");
    return;
  }
  const form = event.currentTarget;
  const data = new FormData(form);
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  $("#friends-status").textContent = "";
  try {
    await cloudRequest("/api/friends/requests", {
      method: "POST",
      body: { identifierType: data.get("identifierType"), identifier: data.get("identifier") }
    });
    form.reset();
    $("#friends-status").textContent = t("friendRequestSent");
    await loadFriends({ silent: true });
  } catch (error) {
    $("#friends-status").textContent = error.message;
  } finally {
    button.disabled = false;
  }
}

async function answerFriendRequestFromUi(requestId, action) {
  try {
    await cloudRequest(`/api/friends/requests/${encodeURIComponent(requestId)}/${action}`, { method: "POST" });
    await loadFriends({ silent: true });
    showToast(t(action === "accept" ? "friendRequestAccepted" : "friendRequestDeclined"));
  } catch (error) {
    $("#friends-status").textContent = error.message;
  }
}

async function removeFriendFromUi(friendUid) {
  try {
    await cloudRequest(`/api/friends/${encodeURIComponent(friendUid)}`, { method: "DELETE" });
    await loadFriends({ silent: true });
    showToast(t("friendRemoved"));
  } catch (error) {
    $("#friends-status").textContent = error.message;
  }
}

function createProfileBadge(badge, earnedAt, showDate) {
  const item = document.createElement("span");
  item.className = `profile-badge rarity-${badge.rarity}${badge.rgb ? " badge-rgb" : ""}`;
  item.style.setProperty("--badge-color", skinData.rarities[badge.rarity].color);
  item.title = `${localizedText(badge.name)}${earnedAt ? ` · ${new Date(earnedAt).toLocaleDateString(language)}` : ""}`;
  const icon = document.createElement("span");
  icon.className = "badge-hex";
  icon.textContent = badge.symbol;
  const name = document.createElement("span");
  name.textContent = localizedText(badge.name);
  item.append(icon, name);
  if (showDate && earnedAt) {
    const date = document.createElement("small");
    date.textContent = new Date(earnedAt).toLocaleDateString(language);
    item.append(date);
  }
  return item;
}

async function loadOwnProfile() {
  const requestId = ++ownProfileRequestId;
  verifiedProfileBadges = null;
  profileStatusMessage = null;
  profileStatusKey = account?.cloudUid ? "profileChecking" : "profileDatabaseRequired";
  renderOwnProfile();
  if (!account?.cloudUid) return;
  try {
    const response = await cloudRequest("/api/me");
    if (requestId !== ownProfileRequestId || account?.cloudUid !== response.profile?.uid) return;
    const profile = response.profile;
    verifiedProfileBadges = new Map(Object.entries(profile.badges || {})
      .filter(([badgeId, earnedAt]) => badgeData?.badges.some((badge) => badge.id === badgeId) &&
        Number.isSafeInteger(earnedAt) && earnedAt > 0));
    updateAccount({
      ...account,
      badges: { ...(account.badges || {}), ...(profile.badges || {}) },
      equippedBadges: Array.isArray(profile.equippedBadges) ? profile.equippedBadges : []
    });
    profileStatusKey = "profileLoaded";
    renderOwnProfile();
  } catch (error) {
    if (requestId === ownProfileRequestId) {
      verifiedProfileBadges = new Map();
      profileStatusKey = null;
      profileStatusMessage = error.message;
      renderOwnProfile();
    }
  }
}

async function toggleEquippedBadge(badgeId) {
  if (!account?.cloudUid || !(verifiedProfileBadges instanceof Map) || profileBadgeSaveInProgress) return;
  if (!verifiedProfileBadges.has(badgeId)) {
    profileStatusKey = "profileBadgeUnavailable";
    profileStatusMessage = null;
    renderOwnProfile();
    return;
  }
  const equippedBadges = [...(account.equippedBadges || [])];
  const index = equippedBadges.indexOf(badgeId);
  if (index >= 0) equippedBadges.splice(index, 1);
  else {
    if (equippedBadges.length >= 3) {
      profileStatusKey = "profileBadgeLimit";
      profileStatusMessage = null;
      renderOwnProfile();
      return;
    }
    equippedBadges.push(badgeId);
  }
  profileBadgeSaveInProgress = true;
  renderOwnProfile();
  try {
    const response = await cloudRequest("/api/me/equipped-badges", {
      method: "PUT",
      body: { equippedBadges }
    });
    if (account?.cloudUid !== response.profile?.uid) return;
    updateAccount({ ...account, equippedBadges: response.profile.equippedBadges || [] });
    profileStatusKey = "profileBadgeSaveSuccess";
    profileStatusMessage = null;
  } catch (error) {
    profileStatusKey = null;
    profileStatusMessage = error.message;
  } finally {
    profileBadgeSaveInProgress = false;
    renderOwnProfile();
  }
}

function renderBadgeDetails(badgeId) {
  const badge = badgeData?.badges.find((entry) => entry.id === badgeId);
  if (!badge) return;
  const rarity = skinData.rarities[badge.rarity];
  const earnedAt = account?.badges?.[badge.id];
  const secretHidden = badge.secret === true && !earnedAt;
  $("#badge-detail-icon").textContent = secretHidden ? "?" : badge.symbol;
  $("#badge-detail-icon").style.setProperty("--badge-color", rarity.color);
  $("#badge-detail-icon").classList.toggle("badge-rgb", badge.rgb === true);
  $("#badge-detail-rarity").textContent = localizedText(rarity);
  $("#badge-detail-rarity").style.color = rarity.color;
  $("#badge-detail-title").textContent = secretHidden ? t("secretBadge") : localizedText(badge.name);
  $("#badge-detail-description").textContent = secretHidden
    ? t("secretBadgeDescription")
    : localizedText(badge.description);
  $("#badge-detail-earned").textContent = earnedAt
    ? t("badgeEarned").replace("{date}", new Date(earnedAt).toLocaleString(language))
    : t("badgeLocked");
}

function openBadgeDetails(badgeId) {
  if (!badgeData?.badges.some((badge) => badge.id === badgeId)) return;
  selectedBadgeId = badgeId;
  renderBadgeDetails(badgeId);
  $("#badge-detail-dialog").showModal();
}

function renderEventDetails(event) {
  const phases = event.phases || [];
  const isActive = (account?.adminMode || event.startsAt <= Date.now()) && event.endsAt > Date.now();
  const completedYetiPhases = account?.eventPhaseProgress?.[event.id] || 0;
  const yetiCompleted = event.gameMode === "yeti-arena" && completedYetiPhases >= phases.length;
  const list = $("#event-phase-list");
  const hasShop = Boolean(event.shop);
  $("#play-event-button").disabled = false;
  $("#close-call-event-retry").hidden = true;
  $("#event-retry-status").hidden = true;
  $("#event-tabs").hidden = !hasShop;
  $("#event-details-tab").setAttribute("aria-selected", "true");
  $("#event-shop-tab").setAttribute("aria-selected", "false");
  $("#event-details-panel").hidden = false;
  $("#event-shop-panel").hidden = true;
  $("#event-progress").hidden = phases.length === 0;
  $("#play-event-button").hidden = !(isActive && (phases.length || event.gameMode === "frost-tokens"));
  $("#play-event-button").dataset.eventId = event.id;
  if (hasShop) renderFrostShop(event);
  if (!phases.length) return;

  if (event.gameMode === "yeti-arena") {
    $("#event-score-summary").textContent = t("eventYetiProgress")
      .replace("{completed}", String(completedYetiPhases))
      .replace("{total}", String(phases.length));
    $("#event-boss-reward").hidden = false;
    $("#event-boss-reward").textContent = yetiCompleted
      ? t("eventYetiCompletedNoRewards")
      : t("eventYetiReward");
    const dateFormat = new Intl.DateTimeFormat(language, { day: "2-digit", month: "short" });
    const difficultyLabels = [
      ["easy", "eventYetiDifficultyEasy"],
      ["medium", "eventYetiDifficultyMedium"],
      ["hard", "eventYetiDifficultyHard"]
    ];
    list.replaceChildren(...phases.map((phase, index) => {
      const card = document.createElement("article");
      const completed = index < completedYetiPhases;
      const current = !completed && index === completedYetiPhases && !yetiCompleted;
      card.className = "event-phase-card";
      card.classList.toggle("event-phase-current", current);
      card.classList.toggle("event-phase-completed", completed);
      const heading = document.createElement("h3");
      heading.textContent = t("eventPhase").replace("{number}", String(phase.number));
      const status = document.createElement("small");
      status.textContent = t(completed
        ? "eventYetiPhaseStatusComplete"
        : current ? "eventYetiPhaseStatusCurrent" : "eventYetiPhaseStatusLocked");
      const dates = document.createElement("small");
      dates.textContent = t("eventDates")
        .replace("{start}", dateFormat.format(event.startsAt))
        .replace("{end}", dateFormat.format(event.endsAt));
      const levels = document.createElement("ul");
      levels.replaceChildren(...difficultyLabels.map(([difficulty, label]) => {
        const item = document.createElement("li");
        item.textContent = t("eventYetiHordeCount")
          .replace("{difficulty}", t(label))
          .replace("{count}", phase.hordes[difficulty].toLocaleString(language));
        return item;
      }));
      const boss = document.createElement("li");
      boss.textContent = t("eventYetiBossInfo")
        .replace("{health}", event.yeti.health.toLocaleString(language));
      levels.append(boss);
      card.append(heading, status, dates, levels);
      if (index === phases.length - 1) {
        const reward = document.createElement("p");
        reward.className = "event-phase-reward";
        reward.textContent = t("eventYetiPhaseReward");
        card.append(reward);
      }
      return card;
    }));
    return;
  }

  if (event.gameMode === "close-call") {
    const completed = boundedInteger(account?.eventPhaseProgress?.[event.id], phases.length);
    const retryAt = account?.closeCallRetryAt || 0;
    $("#event-score-summary").textContent = t("closeCallProgress")
      .replace("{completed}", String(completed))
      .replace("{total}", String(phases.length));
    $("#event-boss-reward").hidden = false;
    $("#event-boss-reward").textContent = t(completed >= phases.length
      ? "closeCallCompleted" : "closeCallFinalReward");
    $("#play-event-button").disabled = completed >= phases.length || retryAt > Date.now();
    $("#close-call-event-retry").hidden = !isActive || completed >= phases.length ||
      retryAt <= Date.now();
    $("#close-call-event-retry").textContent = t("closeCallRetryPay")
      .replace("{amount}", CLOSE_CALL_RETRY_COST_DIAMONDS.toLocaleString(language));
    $("#close-call-event-retry").dataset.eventId = event.id;
    $("#event-retry-status").hidden = retryAt <= Date.now() ||
      completed >= phases.length || !isActive;
    $("#event-retry-status").textContent = retryAt > Date.now()
      ? t("closeCallRetryWait")
        .replace("{time}", formatDuration(retryAt - Date.now()))
        .replace("{amount}", CLOSE_CALL_RETRY_COST_DIAMONDS.toLocaleString(language))
      : "";
    list.replaceChildren(...phases.map((phase, index) => {
      const card = document.createElement("article");
      card.className = "event-phase-card";
      card.classList.toggle("event-phase-completed", index < completed);
      card.classList.toggle("event-phase-current", index === completed && completed < phases.length);
      const heading = document.createElement("h3");
      heading.textContent = t("eventPhase").replace("{number}", String(phase.number));
      const duration = document.createElement("p");
      duration.textContent = `${phase.segmentSeconds}s × 2`;
      const status = document.createElement("small");
      status.textContent = t(index < completed ? "eventYetiPhaseStatusComplete"
        : index === completed ? "eventYetiPhaseStatusCurrent" : "eventYetiPhaseStatusLocked");
      card.append(heading, duration, status);
      return card;
    }));
    return;
  }

  const score = account?.eventProgress?.[event.id] || 0;
  $("#event-score-summary").textContent = t("eventScoreSummary")
    .replace("{score}", score.toLocaleString(language));
  $("#event-boss-reward").hidden = !event.bossScoreBonus;
  if (event.bossScoreBonus) {
    $("#event-boss-reward").textContent = t("eventBossReward")
      .replace("{score}", event.bossScoreBonus.toLocaleString(language));
  }
  list.replaceChildren(...phases.map((phase, index) => {
    const card = document.createElement("article");
    card.className = "event-phase-card";
    const current = (phase.startsAt <= Date.now() && phase.endsAt >= Date.now()) ||
      (account?.adminMode && index === phases.findIndex((entry) => entry.endsAt >= Date.now()));
    card.classList.toggle("event-phase-current", current);
    const heading = document.createElement("h3");
    heading.textContent = t("eventPhase").replace("{number}", String(phase.number));
    const dates = document.createElement("small");
    const dateFormat = new Intl.DateTimeFormat(language, { day: "2-digit", month: "short" });
    dates.textContent = t("eventDates")
      .replace("{start}", dateFormat.format(phase.startsAt))
      .replace("{end}", dateFormat.format(phase.endsAt));
    const targetLabel = document.createElement("p");
    targetLabel.textContent = t("eventScoreTargets");
    const targets = document.createElement("ul");
    targets.replaceChildren(...phase.scoreTargets.map((target) => {
      const item = document.createElement("li");
      item.classList.toggle("event-target-reached", score >= target);
      item.textContent = `${target.toLocaleString(language)} · ${t(score >= target ? "eventTargetReached" : "eventTargetPending")}`;
      return item;
    }));
    card.append(heading, dates, targetLabel, targets);
    const rewards = event.milestoneRewards?.filter((entry) =>
      entry.atScore === phase.scoreTargets.at(-1)) || [];
    for (const reward of rewards) {
      const skin = findSkin(reward.skinId);
      if (skin) {
        const rewardLabel = document.createElement("p");
        rewardLabel.className = "event-phase-reward";
        rewardLabel.textContent = t("eventPhaseReward").replace("{name}", localizedText(skin.name));
        card.append(rewardLabel);
      } else if (reward.badgeId) {
        const badge = badgeData?.badges.find((entry) => entry.id === reward.badgeId);
        if (badge) {
          const rewardLabel = document.createElement("p");
          rewardLabel.className = "event-phase-reward";
          rewardLabel.textContent = localizedText(badge.name);
          card.append(rewardLabel);
        }
      }
    }
    if (phase.ticketReward) {
      const rewardLabel = document.createElement("p");
      rewardLabel.className = "event-phase-reward";
      rewardLabel.textContent = t("eventTicketReward")
        .replace("{amount}", phase.ticketReward.toLocaleString(language));
      card.append(rewardLabel);
    }
    return card;
  }));
}

function renderFrostShop(event) {
  const shop = event.shop;
  const isActive = event.startsAt <= Date.now() && event.endsAt > Date.now();
  const tokenRace = account?.frostTokenRace || { tokens: 0, boostExpiresAt: 0 };
  const tokenCount = tokenRace.tokens.toLocaleString(language);
  $("#frost-token-count").textContent = tokenCount;
  const status = [];
  if (!isActive) status.push(t("frostShopInactive"));
  if (tokenRace.boostExpiresAt > Date.now()) {
    status.push(t("frostBoostActive").replace("{date}", new Date(tokenRace.boostExpiresAt).toLocaleString(language)));
  }
  $("#frost-shop-status").textContent = status.join(" · ");
  const items = shop.skinOffers.map((offer) => {
    const skin = findSkin(offer.skinId);
    const owned = account?.ownedSkins.includes(offer.skinId) === true;
    const disabled = !isActive || !account || owned || tokenRace.tokens < offer.priceTokens;
    const buttonLabel = owned ? t("frostShopOwned") : tokenRace.tokens < offer.priceTokens
      ? t("frostShopInsufficient") : t("frostShopBuy");
    return `<article class="event-shop-item">
      <div class="event-shop-item-copy">
        <span class="${escapeHtml(skinVisualClass(skin))}" style="--skin-color:${escapeHtml(skin.color)};--accent-color:${escapeHtml(skin.accentColor || skin.color)};--skin-opacity:${skin.opacity || 1}" aria-hidden="true"></span>
        <span><strong>${escapeHtml(localizedText(skin.name))}</strong><small>${offer.priceTokens.toLocaleString(language)} ${escapeHtml(t("frostTokenBalance"))}</small></span>
      </div>
      <button class="neon-button cyan" type="button" data-frost-skin="${escapeHtml(offer.skinId)}"${disabled ? " disabled" : ""}>${escapeHtml(buttonLabel)}</button>
    </article>`;
  });
  items.push(...shop.coinPacks.map((pack) => {
    const disabled = !isActive || !account || tokenRace.tokens < pack.priceTokens;
    return `<article class="event-shop-item">
      <div class="event-shop-item-copy"><span class="frost-shop-symbol" aria-hidden="true">₵</span><span><strong>${escapeHtml(t("frostCoinPack").replace("{amount}", pack.amount.toLocaleString(language)).replace("{price}", pack.priceTokens.toLocaleString(language)))}</strong></span></div>
      <button class="neon-button gold-button" type="button" data-frost-coins="${pack.amount}"${disabled ? " disabled" : ""}>${escapeHtml(t("frostShopBuy"))}</button>
    </article>`;
  }));
  const boost = shop.tokenBoost;
  const boostDisabled = !isActive || !account || tokenRace.tokens < boost.priceTokens;
  items.push(`<article class="event-shop-item">
    <div class="event-shop-item-copy"><span class="frost-shop-symbol" aria-hidden="true">×3</span><span><strong>${escapeHtml(t("frostTokenBoost").replace("{price}", boost.priceTokens.toLocaleString(language)))}</strong></span></div>
    <button class="neon-button cyan" type="button" data-frost-boost="true"${boostDisabled ? " disabled" : ""}>${escapeHtml(t("frostShopBuy"))}</button>
  </article>`);
  $("#frost-shop-list").innerHTML = items.join("");
}

function purchaseFrostShopItem(kind, value, spendConfirmed = false) {
  const event = eventData?.events.find((entry) => entry.id === FROST_TOKEN_EVENT_ID);
  if (!account || !event || event.startsAt > Date.now() || event.endsAt <= Date.now()) return;
  const tokenRace = account.frostTokenRace;
  const offer = kind === "skin"
    ? event.shop.skinOffers.find((entry) => entry.skinId === value)
    : null;
  const pack = kind === "coins"
    ? event.shop.coinPacks.find((entry) => entry.amount === value)
    : null;
  const boost = kind === "boost" ? event.shop.tokenBoost : null;
  const purchase = offer || pack || boost;
  if (!purchase) return;
  const priceTokens = purchase.priceTokens;
  if (!spendConfirmed) {
    const title = kind === "skin"
      ? localizedText(findSkin(offer.skinId)?.name)
      : kind === "coins"
        ? t("frostCoinPack").replace("{amount}", pack.amount.toLocaleString(language))
          .replace("{price}", priceTokens.toLocaleString(language))
        : t("frostTokenBoost").replace("{price}", priceTokens.toLocaleString(language));
    openSpendConfirmation({
      title,
      description: t("spendDescription"),
      currency: "frostTokens",
      amount: priceTokens,
      onConfirm: () => purchaseFrostShopItem(kind, value, true)
    });
    return;
  }
  try {
    if (kind === "skin") {
      if (account.ownedSkins.includes(offer.skinId) || tokenRace.tokens < offer.priceTokens) return false;
      persistAccount({
        ...account,
        ownedSkins: [...account.ownedSkins, offer.skinId],
        frostTokenRace: { ...tokenRace, tokens: tokenRace.tokens - offer.priceTokens }
      });
      showToast(t("frostSkinPurchased"));
    } else if (kind === "coins") {
      const pack = event.shop.coinPacks.find((entry) => entry.amount === value);
      if (!pack || tokenRace.tokens < pack.priceTokens) return false;
      persistAccount({
        ...account,
        coins: account.coins + pack.amount,
        frostTokenRace: { ...tokenRace, tokens: tokenRace.tokens - pack.priceTokens }
      });
      showToast(t("frostCoinsPurchased"));
    } else if (kind === "boost") {
      if (tokenRace.tokens < boost.priceTokens) return false;
      persistAccount({
        ...account,
        frostTokenRace: {
          ...tokenRace,
          tokens: tokenRace.tokens - boost.priceTokens,
          boostExpiresAt: Math.max(Date.now(), tokenRace.boostExpiresAt) + boost.durationMs
        }
      });
      showToast(t("frostBoostPurchased"));
    }
  } catch (error) {
    showToast(error.message);
    return false;
  }
  renderFrostShop(event);
  return true;
}

function completeYetiEventPhase(nextAccount, event, phaseNumber, earnedAt = Date.now()) {
  if (event?.gameMode !== "yeti-arena" || !event.phases?.length || !event.completionReward) {
    throw new Error("Os dados de conclusão do evento do Yeti estão incompletos.");
  }
  const completedPhases = boundedInteger(
    nextAccount.eventPhaseProgress?.[event.id],
    event.phases.length
  );
  if (phaseNumber !== completedPhases + 1) {
    return { account: nextAccount, completed: false, diamondsGranted: 0 };
  }
  let updatedAccount = {
    ...nextAccount,
    eventPhaseProgress: {
      ...nextAccount.eventPhaseProgress,
      [event.id]: phaseNumber
    }
  };
  let diamondsGranted = 0;
  if (phaseNumber === event.phases.length && !updatedAccount.badges?.[event.completionReward.badgeId]) {
    diamondsGranted = Math.min(
      event.completionReward.diamonds,
      MAX_CURRENCY_BALANCE - (updatedAccount.diamonds || 0)
    );
    updatedAccount = recordBadge({
      ...updatedAccount,
      diamonds: (updatedAccount.diamonds || 0) + diamondsGranted
    }, event.completionReward.badgeId, earnedAt);
  }
  return { account: updatedAccount, completed: true, diamondsGranted };
}

function applyEventMilestoneRewards(nextAccount, eventId, score) {
  const event = eventData?.events.find((entry) => entry.id === eventId);
  if (!event) return nextAccount;
  const maximumScore = event.phases?.at(-1)?.scoreTargets?.at(-1);
  const savedScore = Number.isSafeInteger(maximumScore) ? Math.min(score, maximumScore) : score;
  const ownedSkins = new Set(nextAccount.ownedSkins);
  let updatedAccount = nextAccount;
  for (const reward of event.milestoneRewards || []) {
    const rewardPhase = event.phases?.find((phase) =>
      phase.scoreTargets.includes(reward.atScore));
    const phaseStartsAt = rewardPhase ? timestamp(rewardPhase.startsAt) : 0;
    if (savedScore < reward.atScore || !account?.adminMode && phaseStartsAt > Date.now()) continue;
    if (reward.skinId) ownedSkins.add(reward.skinId);
    if (reward.badgeId) updatedAccount = recordBadge(updatedAccount, reward.badgeId);
  }
  const completedPhases = boundedInteger(
    updatedAccount.eventPhaseProgress?.[eventId],
    event.phases?.length || 0
  );
  let phaseProgress = completedPhases;
  let ticketBalance = updatedAccount.giantRouletteTickets || 0;
  for (const phase of event.phases || []) {
    if (phase.number <= phaseProgress || !phase.ticketReward ||
      savedScore < phase.scoreTargets.at(-1) ||
      !account?.adminMode && timestamp(phase.startsAt) > Date.now()) continue;
    ticketBalance = Math.min(Number.MAX_SAFE_INTEGER, ticketBalance + phase.ticketReward);
    phaseProgress = phase.number;
  }
  return {
    ...updatedAccount,
    eventProgress: { ...updatedAccount.eventProgress, [eventId]: savedScore },
    eventPhaseProgress: phaseProgress > completedPhases
      ? { ...updatedAccount.eventPhaseProgress, [eventId]: phaseProgress }
      : updatedAccount.eventPhaseProgress,
    giantRouletteTickets: ticketBalance,
    ownedSkins: [...ownedSkins]
  };
}

function renderInbox() {
  const list = $("#inbox-list");
  if (!list) return;
  updateInboxBadge();
  $$("[data-inbox-tab]").forEach((tab) => {
    const selected = tab.dataset.inboxTab === activeInboxTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  list.setAttribute("aria-labelledby", `inbox-${activeInboxTab}-tab`);
  if (!account) {
    list.replaceChildren();
    return;
  }
  const entries = activeInboxTab === "messages"
    ? account.inbox.messages
    : account.inbox.rewards.filter((reward) => ["promo-code", "admin", "friend-gift"].includes(reward.source));
  const friendRequests = activeInboxTab === "messages" ? friendsData.incoming : [];
  if (!entries.length && !friendRequests.length) {
    const empty = document.createElement("p");
    empty.className = "inbox-empty";
    empty.textContent = t(activeInboxTab === "messages" ? "inboxMessagesEmpty" : "inboxRewardsEmpty");
    list.replaceChildren(empty);
    return;
  }
  const requestCards = friendRequests.slice().reverse()
    .map((request) => createFriendRequestCard(request, true));
  const messageCards = entries.slice().reverse().map((entry) => {
    const card = document.createElement("article");
    card.className = `inbox-entry${activeInboxTab === "messages" && !entry.read ? " unread" : ""}${entry.id === "christmas-update-1-1" ? " christmas-update-message" : ""}`;
    const title = document.createElement("h3");
    const copy = document.createElement("p");
    if (activeInboxTab === "messages") {
      title.textContent = localizedText(entry.title);
      copy.textContent = localizedText(entry.body);
    } else {
      const skin = entry.type === "skin"
        ? skinData.categories[skinCategories.find((category) =>
          skinData.categories[category].some((item) => item.id === entry.skinId)
        )]?.find((item) => item.id === entry.skinId)
        : null;
      title.textContent = entry.type === "skin"
        ? localizedText(skin?.name) || entry.skinId
        : entry.type === "diamonds"
          ? t("diamondsAmount").replace("{amount}", entry.amount.toLocaleString(language))
          : `${entry.amount.toLocaleString(language)} ${t("coins")}`;
      if (entry.source === "admin") {
        copy.textContent = t("adminGiftReceived");
      } else if (entry.source === "friend-gift") {
        copy.textContent = t("friendGiftReceived").replace("{username}", entry.senderUsername || t("player"));
      } else if (entry.source === "promo-code") {
        copy.textContent = t("promoRewardDetails")
          .replace("{title}", localizedText(entry.promoTitle) || t("rewards"))
          .replace("{code}", entry.promoCode || "");
      } else if (entry.type === "skin") {
        const rarity = skinData.rarities[entry.rarity];
        copy.textContent = t("luckDropSkinReward")
          .replace("{name}", localizedText(skin?.name) || entry.skinId)
          .replace("{rarity}", localizedText(rarity));
      } else if (entry.type === "diamonds") {
        copy.textContent = t("rewards");
      } else {
        copy.textContent = t("luckDropCoinsReward")
          .replace("{amount}", entry.amount.toLocaleString(language))
          .replace("{rarity}", localizedText(skinData.rarities[entry.rarity]));
      }
    }
    const date = document.createElement("time");
    date.dateTime = new Date(entry.createdAt).toISOString();
    date.textContent = new Date(entry.createdAt).toLocaleString(language);
    card.append(title, copy, date);
    if (activeInboxTab === "rewards") {
      const claim = document.createElement("button");
      claim.className = "small-button";
      claim.type = "button";
      claim.dataset.claimReward = entry.id;
      claim.disabled = entry.claimed;
      claim.textContent = entry.claimed ? t("rewardClaimed") : t("claimReward");
      card.append(claim);
    }
    return card;
  });
  list.replaceChildren(...requestCards, ...messageCards);
}

function renderDiamondPackages() {
  const list = $("#diamond-package-list");
  if (!list || !storeData?.diamondPackages) return;
  list.replaceChildren(...storeData.diamondPackages.map((pack) => {
    const card = document.createElement("article");
    card.className = "diamond-package";
    const description = document.createElement("div");
    const amount = document.createElement("strong");
    amount.textContent = t("diamondsAmount").replace("{amount}", pack.diamonds.toLocaleString(language));
    const cost = document.createElement("p");
    cost.textContent = t("moneyVoidCost").replace("{amount}", formatMoneyVoid(pack.priceMoneyVoid));
    description.append(amount, cost);
    const button = document.createElement("button");
    button.className = "neon-button gold-button";
    button.type = "button";
    button.dataset.diamondPackage = pack.id;
    button.textContent = t("buyDiamonds");
    button.disabled = !account || moneyVoid < pack.priceMoneyVoid;
    card.append(description, button);
    return card;
  }));
  renderDiamondStoreOffers();
  const skinList = $("#diamond-skin-list");
  if (!skinList || !storeData.diamondSkins) return;
  skinList.replaceChildren(...storeData.diamondSkins.map((offer) => {
    const skin = skinData.categories[offer.category].find((entry) => entry.id === offer.skinId);
    if (!skin) throw new Error(`Skin de diamantes não encontrada: ${offer.skinId}.`);
    const card = document.createElement("article");
    card.className = "diamond-package diamond-skin-package";
    const description = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = localizedText(skin.name);
    const detail = document.createElement("p");
    detail.textContent = localizedText(skin.description);
    const visual = document.createElement("span");
    visual.className = skinVisualClass(skin);
    visual.style.setProperty("--skin-color", skin.color);
    visual.setAttribute("aria-hidden", "true");
    description.append(name, detail);
    const button = document.createElement("button");
    button.className = "neon-button gold-button";
    button.type = "button";
    button.dataset.diamondSkin = offer.id;
    button.textContent = ownedSkins.has(skin.id)
      ? t("diamondSkinOwned")
      : t("diamondSkinBuy").replace("{amount}", offer.priceDiamonds.toLocaleString(language));
    button.disabled = !account || ownedSkins.has(skin.id) || diamonds < offer.priceDiamonds;
    card.append(visual, description, button);
    return card;
  }));
}

function renderDiamondStoreOffers(now = Date.now()) {
  const coinList = $("#diamond-coin-package-list");
  const limitedList = $("#diamond-limited-offer-list");
  const limitedSection = $("#diamond-limited-offers");
  if (!coinList || !limitedList || !limitedSection || !storeData?.diamondCoinPackages) return;

  coinList.replaceChildren(...storeData.diamondCoinPackages.map((offer) =>
    renderDiamondStoreOfferCard({ ...offer, kind: "coin-exchange" })));

  const offers = storeData.decemberDiamondOffers;
  const limitedOffers = [];
  if (isDecemberOfferActive(offers, now)) {
    if (!hasPurchasedDiamondOffer(offers.season.id)) {
      limitedOffers.push({ ...offers.season, kind: "season-pack" });
    }
    if (!hasPurchasedDiamondOffer(offers.gold.id)) {
      limitedOffers.push({ ...offers.gold, kind: "gold-pack" });
    }
  }
  if (isChristmasGiftActive(offers, now) &&
    !hasPurchasedDiamondOffer(offers.christmasGift.id)) {
    limitedOffers.push({ ...offers.christmasGift, kind: "christmas-gift" });
  }
  limitedList.replaceChildren(...limitedOffers.map(renderDiamondStoreOfferCard));
  limitedSection.hidden = limitedOffers.length === 0;
  scheduleDiamondOfferRerender(offers, now);
}

function renderDiamondStoreOfferCard(offer) {
  const card = document.createElement("article");
  card.className = `diamond-package diamond-store-offer diamond-store-offer-${offer.kind}`;
  const description = document.createElement("div");
  const title = document.createElement("strong");
  const copy = document.createElement("p");
  const skinIds = offer.kind === "season-pack"
    ? [offer.skinId]
    : offer.kind === "christmas-gift" ? offer.skinIds : [];
  const skins = skinIds.map((skinId) => findSkin(skinId));
  if (skins.some((skin) => !skin)) throw new Error(`Skin de oferta de diamantes não encontrada: ${skinIds}.`);

  if (offer.kind === "coin-exchange") {
    title.textContent = t("diamondCoinsAmount").replace("{amount}", offer.coins.toLocaleString(language));
    copy.textContent = t("diamondCoinsBuy").replace("{amount}", offer.priceDiamonds.toLocaleString(language));
  } else {
    title.textContent = t(offer.kind === "season-pack"
      ? "decemberSeasonTitle"
      : offer.kind === "gold-pack" ? "decemberGoldTitle" : "decemberGiftTitle");
    copy.textContent = t(offer.kind === "season-pack"
      ? "decemberSeasonDescription"
      : offer.kind === "gold-pack" ? "decemberGoldDescription" : "decemberGiftDescription");
  }
  description.append(title, copy);

  if (offer.kind === "season-pack") {
    const progress = document.createElement("small");
    const passProgress = diamondOfferPassProgress(offer);
    progress.className = "diamond-offer-pass-progress";
    progress.textContent = passProgress
      ? t("decemberPassProgress")
        .replaceAll("{current}", passProgress.currentLevel.toLocaleString(language))
        .replaceAll("{target}", passProgress.targetLevel.toLocaleString(language))
        .replaceAll("{maximum}", passProgress.maxLevel.toLocaleString(language))
      : t("decemberOfferUnavailable");
    description.append(progress);
    if (passProgress?.levels === 0) {
      const notice = document.createElement("small");
      notice.className = "diamond-offer-pass-progress";
      notice.textContent = t("decemberPassAtMaximum");
      description.append(notice);
    } else if (passProgress && passProgress.levels < offer.passLevels) {
      const notice = document.createElement("small");
      notice.className = "diamond-offer-pass-progress";
      notice.textContent = t("decemberPassAdjusted");
      description.append(notice);
    }
  }

  if (skins.length) {
    const skinPreview = document.createElement("div");
    skinPreview.className = "diamond-offer-skin-preview";
    for (const skin of skins) {
      const visual = document.createElement("span");
      visual.className = skinVisualClass(skin);
      visual.style.setProperty("--skin-color", skin.color);
      visual.style.setProperty("--accent-color", skin.accentColor || skin.color);
      visual.setAttribute("aria-label", localizedText(skin.name));
      skinPreview.append(visual);
    }
    card.append(skinPreview);
  }

  const button = document.createElement("button");
  button.className = "neon-button gold-button";
  button.type = "button";
  button.dataset.diamondOffer = offer.id;
  button.textContent = offer.kind === "christmas-gift"
    ? t("decemberGiftClaim")
    : offer.kind === "coin-exchange"
      ? t("diamondCoinsBuy").replace("{amount}", offer.priceDiamonds.toLocaleString(language))
      : t("decemberOfferBuy").replace("{amount}", offer.priceDiamonds.toLocaleString(language));
  const coinsFit = account?.admEnabled ||
    (account && account.coins + offer.coins <= MAX_CURRENCY_BALANCE);
  button.disabled = !account || account.diamonds < (offer.priceDiamonds || 0) || !coinsFit ||
    (offer.kind === "season-pack" && !battlePassData);
  card.append(description, button);
  return card;
}

function diamondOfferPassProgress(offer) {
  if (!battlePassData || offer.kind !== "season-pack") return null;
  const maxLevel = battlePassData.levels.length;
  const currentLevel = Math.min(maxLevel, Math.max(1, account?.battlePass?.level || 1));
  const targetLevel = Math.min(maxLevel, currentLevel + offer.passLevels);
  return { currentLevel, targetLevel, maxLevel, levels: targetLevel - currentLevel };
}

function isDecemberOfferActive(offers, now = Date.now()) {
  return Boolean(offers && now >= timestamp(offers.startsAt) && now < timestamp(offers.endsAt));
}

function isChristmasGiftActive(offers = storeData?.decemberDiamondOffers, now = Date.now()) {
  const gift = offers?.christmasGift;
  return Boolean(gift && now >= timestamp(gift.startsAt) && now < timestamp(gift.endsAt));
}

function hasPurchasedDiamondOffer(offerId) {
  return Boolean(account?.purchasedDiamondOffers?.includes(offerId));
}

function scheduleDiamondOfferRerender(offers, now = Date.now()) {
  clearTimeout(diamondOfferTimeout);
  if (!offers) return;
  const boundaries = [timestamp(offers.startsAt), timestamp(offers.endsAt),
    timestamp(offers.christmasGift?.startsAt), timestamp(offers.christmasGift?.endsAt)];
  const nextBoundary = Math.min(...boundaries.filter((boundary) => boundary > now));
  if (!Number.isFinite(nextBoundary)) return;
  diamondOfferTimeout = setTimeout(() => {
    if ($("#screen-diamonds")?.classList.contains("active")) renderDiamondPackages();
  }, nextBoundary - now + 50);
}

function findDiamondStoreOffer(offerId) {
  const coinPackage = storeData?.diamondCoinPackages?.find((offer) => offer.id === offerId);
  if (coinPackage) return { ...coinPackage, kind: "coin-exchange" };
  const offers = storeData?.decemberDiamondOffers;
  if (offers?.season?.id === offerId) return { ...offers.season, kind: "season-pack" };
  if (offers?.gold?.id === offerId) return { ...offers.gold, kind: "gold-pack" };
  if (offers?.christmasGift?.id === offerId) return { ...offers.christmasGift, kind: "christmas-gift" };
  return null;
}

function isDiamondStoreOfferAvailable(offer, now = Date.now()) {
  if (!offer || !account) return false;
  if (offer.kind === "coin-exchange") return true;
  if (hasPurchasedDiamondOffer(offer.id)) return false;
  return offer.kind === "christmas-gift"
    ? isChristmasGiftActive(storeData?.decemberDiamondOffers, now)
    : isDecemberOfferActive(storeData?.decemberDiamondOffers, now);
}

function diamondStoreOfferTitle(offer) {
  if (offer.kind === "coin-exchange") {
    return t("diamondCoinsAmount").replace("{amount}", offer.coins.toLocaleString(language));
  }
  return t(offer.kind === "season-pack"
    ? "decemberSeasonTitle"
    : offer.kind === "gold-pack" ? "decemberGoldTitle" : "decemberGiftTitle");
}

function diamondStoreOfferDescription(offer) {
  if (offer.kind === "coin-exchange") {
    return t("diamondCoinsBuy").replace("{amount}", offer.priceDiamonds.toLocaleString(language));
  }
  return t(offer.kind === "season-pack"
    ? "decemberSeasonDescription"
    : offer.kind === "gold-pack" ? "decemberGoldDescription" : "decemberGiftDescription");
}

function openDiamondStoreOffer(offerId) {
  const offer = findDiamondStoreOffer(offerId);
  if (!offer || !account) return;
  if (!isDiamondStoreOfferAvailable(offer)) {
    showToast(t(hasPurchasedDiamondOffer(offer.id)
      ? "decemberOfferAlreadyPurchased"
      : "decemberOfferUnavailable"));
    return;
  }
  pendingDiamondOfferId = offer.id;
  const cost = offer.priceDiamonds || 0;
  $("#diamond-offer-purchase-title").textContent = diamondStoreOfferTitle(offer);
  $("#diamond-offer-purchase-copy").textContent = diamondStoreOfferDescription(offer);
  $("#diamond-offer-purchase-balance").textContent = formatCurrencyBalance(account.diamonds);
  $("#diamond-offer-purchase-cost").textContent = cost
    ? `${cost.toLocaleString(language)} ${t("diamonds")}`
    : t("admGiftFree");
  $("#diamond-offer-purchase-after").textContent =
    `${Math.max(0, account.diamonds - cost).toLocaleString(language)} ${t("diamonds")}`;
  $("#diamond-offer-purchase-error").textContent =
    account.diamonds < cost ? t("decemberOfferInsufficient") : "";
  $("#confirm-diamond-offer-purchase").textContent =
    offer.kind === "christmas-gift" ? t("decemberGiftClaim") : t("decemberOfferConfirm");
  $("#confirm-diamond-offer-purchase").disabled = account.diamonds < cost;
  const progress = $("#diamond-offer-pass-progress");
  const passProgress = diamondOfferPassProgress(offer);
  progress.textContent = passProgress
    ? t("decemberPassProgress")
      .replace(/\{current\}/g, passProgress.currentLevel.toLocaleString(language))
      .replace(/\{target\}/g, passProgress.targetLevel.toLocaleString(language))
      .replace(/\{maximum\}/g, passProgress.maxLevel.toLocaleString(language))
    : "";
  $("#diamond-offer-purchase-dialog").showModal();
}

function purchaseDiamondStoreOffer() {
  const offer = findDiamondStoreOffer(pendingDiamondOfferId);
  const button = $("#confirm-diamond-offer-purchase");
  if (!offer || !account) return;
  button.disabled = true;
  $("#diamond-offer-purchase-error").textContent = "";
  try {
    if (!isDiamondStoreOfferAvailable(offer)) {
      throw new Error(t(hasPurchasedDiamondOffer(offer.id)
        ? "decemberOfferAlreadyPurchased"
        : "decemberOfferUnavailable"));
    }
    if (account.diamonds < (offer.priceDiamonds || 0)) {
      throw new Error(t("decemberOfferInsufficient"));
    }
    if (!account.admEnabled && account.coins + offer.coins > MAX_CURRENCY_BALANCE) {
      throw new Error(t("rewardBalanceError"));
    }

    let updated = {
      ...account,
      diamonds: account.admEnabled ? ADM_BALANCE : account.diamonds - (offer.priceDiamonds || 0),
      coins: account.admEnabled ? ADM_BALANCE : account.coins + offer.coins
    };
    if (offer.kind === "season-pack") {
      const passProgress = diamondOfferPassProgress(offer);
      if (!passProgress) throw new Error(t("decemberOfferUnavailable"));
      const { currentLevel, targetLevel } = passProgress;
      updated = {
        ...updated,
        ownedSkins: [...new Set([...updated.ownedSkins, offer.skinId])],
        battlePass: { ...updated.battlePass, level: targetLevel, tokens: 0 }
      };
      for (let level = currentLevel + 1; level <= targetLevel; level += 1) {
        updated = applyBattlePassRewardsToLevel(updated, level, "free", battlePassData);
        if (updated.battlePass.premium) {
          updated = applyBattlePassRewardsToLevel(updated, level, "premium", battlePassData);
        }
      }
    } else if (offer.kind === "christmas-gift") {
      if (!isChristmasGiftActive(storeData?.decemberDiamondOffers)) {
        throw new Error(t("decemberOfferUnavailable"));
      }
      updated = {
        ...updated,
        ownedSkins: [...new Set([...updated.ownedSkins, ...offer.skinIds])]
      };
    }

    updated.purchasedDiamondOffers = [...new Set([
      ...(account.purchasedDiamondOffers || []),
      offer.id
    ])];
    if (!Number.isSafeInteger(updated.coins) || updated.coins > MAX_CURRENCY_BALANCE ||
      !Number.isSafeInteger(updated.diamonds) || updated.diamonds < 0 ||
      updated.diamonds > MAX_CURRENCY_BALANCE) {
      throw new Error(t("rewardBalanceError"));
    }
    if (offer.priceDiamonds) updated = recordBadge(updated, "first-diamond-purchase");
    persistAccount(updated);
    $("#diamond-offer-purchase-dialog").close();
    pendingDiamondOfferId = null;
    renderDiamondPackages();
    if (offer.kind === "season-pack") renderBattlePass();
    showToast(t(offer.kind === "christmas-gift"
      ? "decemberGiftReceived"
      : "decemberOfferPurchased"));
  } catch (error) {
    $("#diamond-offer-purchase-error").textContent = error.message || t("decemberOfferUnavailable");
    button.disabled = account.diamonds < (offer.priceDiamonds || 0);
  }
}

function makeInboxReward(reward) {
  return { id: randomHex(8), createdAt: Date.now(), claimed: false, ...reward };
}

function findSkin(skinId) {
  if (!skinData) return undefined;
  return skinCategories.flatMap((category) => skinData.categories[category])
    .find((skin) => skin.id === skinId);
}

function skinVisualClass(skin) {
  return `skin-visual ${skin.shape} skin-${skin.id}`;
}

function getLuckDropEligibleSkins(rarity, owned = ownedSkins) {
  if (!skinData) return [];
  const welcomeSkinIds = new Set((storeData?.welcomePackage?.items || []).map((item) => item.skinId));
  const excludedSkinIds = getPassAndEventSkinIds();
  return skinCategories.flatMap((category) => skinData.categories[category])
    .filter((skin) => skin.rarity === rarity &&
      skin.leagueReward !== true &&
      (!skin.availableFrom || Date.now() >= timestamp(skin.availableFrom)) &&
      !owned.has(skin.id) &&
      !welcomeSkinIds.has(skin.id) &&
      !excludedSkinIds.has(skin.id) &&
      (rarity !== "legendary" || skin.id === storeData.luckDrop.exclusiveSkinId));
}

function getPassAndEventSkinIds() {
  const passSkinIds = (battlePassData?.levels || []).flatMap((level) =>
    ["free", "premium"].flatMap((track) =>
      (level[track] || []).filter((reward) => reward.type === "skin").map((reward) => reward.skinId)
    ));
  const passDropSkinIds = battlePassData?.luckDrop?.skinIds || [];
  return new Set([...passSkinIds, ...passDropSkinIds, ...getEventSkinIds()]);
}

function getEventSkinIds() {
  const eventRewards = (eventData?.events || []).flatMap((event) =>
    (event.milestoneRewards || []).map((reward) => reward.skinId));
  const eventShopSkins = (eventData?.events || []).flatMap((event) =>
    (event.shop?.skinOffers || []).map((offer) => offer.skinId));
  const catalogEventSkins = (skinData?.events || []).map((event) => event.skin?.id).filter(Boolean);
  return new Set([...eventRewards, ...eventShopSkins, ...catalogEventSkins]);
}

function getBattlePassDropEligibleSkins(rarity) {
  const eventSkinIds = getEventSkinIds();
  return (battlePassData?.luckDrop?.skinIds || [])
    .map((skinId) => findSkin(skinId))
    .filter((skin) => skin && skin.rarity === rarity &&
      skin.leagueReward !== true &&
      !ownedSkins.has(skin.id) && !eventSkinIds.has(skin.id));
}

function rollLuckDropRarity() {
  const roll = crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * 100;
  let cumulative = 0;
  for (const tier of ["common", "uncommon", "rare", "epic", "legendary"]) {
    cumulative += storeData.luckDrop.rarityOdds[tier];
    if (roll < cumulative) return tier;
  }
  throw new Error("As chances da Luck Drop não incluem a raridade sorteada.");
}

function rollLuckDropReward(forcedRarity = null, owned = ownedSkins) {
  const luckDrop = storeData.luckDrop;
  const rarity = VAULT_RARITIES.has(forcedRarity) ? forcedRarity : rollLuckDropRarity();
  const eligibleSkins = getLuckDropEligibleSkins(rarity, owned);
  if (eligibleSkins.length) {
    const index = Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * eligibleSkins.length);
    return {
      type: "skin",
      skinId: eligibleSkins[index].id,
      rarity,
      fallbackCoins: luckDrop.coinRewards[rarity],
      source: "luck-drop"
    };
  }
  return {
    type: "coins",
    amount: luckDrop.coinRewards[rarity],
    rarity,
    source: "luck-drop"
  };
}

function rollStarsDropReward() {
  const drop = storeData.starsDrop;
  const roll = crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * 100;
  let cumulative = 0;
  for (const set of drop.planetSets) {
    cumulative += set.odds;
    if (roll < cumulative) {
      return {
        type: "skin-set",
        skinIds: set.skinIds,
        setName: set.name,
        rarity: "mythic",
        source: "stars"
      };
    }
  }
  for (const reward of drop.rewards) {
    cumulative += reward.odds;
    if (roll < cumulative) {
      if (reward.type === "charges") {
        const ability = STARTING_ABILITIES[
          Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * STARTING_ABILITIES.length)
        ];
        return { ...reward, abilityId: ability.id, source: "stars" };
      }
      return { ...reward, source: "stars" };
    }
  }
  throw new Error("As chances de As Estrelas não incluem o resultado sorteado.");
}

function giantRouletteWheelSegments(roulette) {
  const segments = [];
  for (const [rewardIndex, reward] of (roulette?.rewards || []).entries()) {
    if (reward.type === "gold") {
      for (const [goldRewardIndex, goldReward] of reward.rewards.entries()) {
        segments.push({
          type: "coins",
          amount: goldReward.amount,
          name: reward.name,
          odds: reward.odds * goldReward.odds / 100,
          rewardIndex,
          goldRewardIndex
        });
      }
    } else {
      segments.push({ ...reward, rewardIndex });
    }
  }
  return segments;
}

function giantRouletteTargetRotation(segmentIndex, segments, currentRotation = 0) {
  const totalOdds = segments.reduce((total, segment) => total + segment.odds, 0);
  const selected = segments[segmentIndex];
  if (!selected || !Number.isFinite(totalOdds) || totalOdds <= 0 ||
    !Number.isFinite(currentRotation)) {
    throw new RangeError("O setor sorteado da Roleta dos Gigantes é inválido.");
  }
  const precedingOdds = segments
    .slice(0, segmentIndex)
    .reduce((total, segment) => total + segment.odds, 0);
  const selectedMidpoint = (precedingOdds + selected.odds / 2) / totalOdds * 360;
  const destination = ((360 - selectedMidpoint) % 360 + 360) % 360;
  const currentPosition = ((currentRotation % 360) + 360) % 360;
  const alignment = (destination - currentPosition + 360) % 360;
  return currentRotation + 6 * 360 + alignment;
}

function rollGiantRouletteReward(roll, goldRoll) {
  const roulette = storeData?.giantRoulette;
  const wheelSegments = giantRouletteWheelSegments(roulette);
  const randomPercent = () => crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * 100;
  const rewardRoll = roll ?? randomPercent();
  let cumulative = 0;
  for (const [rewardIndex, reward] of (roulette?.rewards || []).entries()) {
    cumulative += reward.odds;
    if (rewardRoll < cumulative) {
      if (reward.type !== "gold") {
        return {
          ...reward,
          rouletteWheelIndex: wheelSegments.findIndex((segment) => segment.rewardIndex === rewardIndex),
          source: "giant-roulette"
        };
      }
      let goldCumulative = 0;
      const amountRoll = goldRoll ?? randomPercent();
      for (const [goldRewardIndex, goldReward] of reward.rewards.entries()) {
        goldCumulative += goldReward.odds;
        if (amountRoll < goldCumulative) {
          return {
            type: "coins",
            amount: goldReward.amount,
            rouletteWheelIndex: wheelSegments.findIndex((segment) =>
              segment.rewardIndex === rewardIndex && segment.goldRewardIndex === goldRewardIndex
            ),
            source: "giant-roulette",
            gold: true
          };
        }
      }
      throw new Error("As chances da Luck Ouro não incluem o resultado sorteado.");
    }
  }
  throw new Error("As chances da Roleta dos Gigantes não incluem o resultado sorteado.");
}

function applyGiantRouletteReward(nextAccount, reward) {
  const applied = applyGiantRouletteRewardBase(nextAccount, reward);
  return {
    ...applied,
    account: grantSkillCardBonus(applied.account, reward.bonusSkillCards)
  };
}

function applyGiantRouletteRewardBase(nextAccount, reward) {
  const roulette = storeData.giantRoulette;
  if (reward.type === "skin-set") {
    const owned = new Set(nextAccount.ownedSkins);
    const duplicate = reward.skinIds.every((skinId) => owned.has(skinId));
    if (duplicate) {
      return {
        account: {
          ...nextAccount,
          diamonds: Math.min(
            MAX_CURRENCY_BALANCE,
            nextAccount.diamonds + roulette.skinSetDuplicateDiamonds
          )
        },
        result: { ...reward, duplicate: true, duplicateDiamonds: roulette.skinSetDuplicateDiamonds }
      };
    }
    for (const skinId of reward.skinIds) owned.add(skinId);
    return {
      account: { ...nextAccount, ownedSkins: [...owned] },
      result: { ...reward, duplicate: false }
    };
  }
  if (reward.type === "profile-frame") {
    const duplicate = nextAccount.ownedProfileFrames.includes(reward.frameId);
    if (duplicate) {
      return {
        account: {
          ...nextAccount,
          diamonds: Math.min(
            MAX_CURRENCY_BALANCE,
            nextAccount.diamonds + roulette.profileFrameDuplicateDiamonds
          )
        },
        result: { ...reward, duplicate: true, duplicateDiamonds: roulette.profileFrameDuplicateDiamonds }
      };
    }
    return {
      account: {
        ...nextAccount,
        ownedProfileFrames: [...nextAccount.ownedProfileFrames, reward.frameId]
      },
      result: { ...reward, duplicate: false }
    };
  }
  if (reward.type === "ticket") {
    const giantRouletteTickets = nextAccount.giantRouletteTickets + reward.amount;
    if (!Number.isSafeInteger(giantRouletteTickets)) throw new Error(t("rewardBalanceError"));
    return {
      account: { ...nextAccount, giantRouletteTickets },
      result: reward
    };
  }
  if (reward.type === "coins") {
    return {
      account: {
        ...nextAccount,
        coins: Math.min(MAX_CURRENCY_BALANCE, nextAccount.coins + reward.amount)
      },
      result: reward
    };
  }
  throw new Error("Recompensa inválida na Roleta dos Gigantes.");
}

function rollStoreLuckDropReward() {
  const rewards = storeData.luckDrop.shopRewards;
  const roll = crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * 100;
  let cumulative = 0;
  for (const reward of rewards) {
    cumulative += reward.odds;
    if (roll < cumulative) {
      if (reward.type === "skin-set") {
        return {
          ...reward,
          setName: reward.name,
          rarity: "common",
          source: "luck-drop"
        };
      }
      if (reward.type === "charges") {
        const ability = STARTING_ABILITIES[
          Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * STARTING_ABILITIES.length)
        ];
        return { ...reward, abilityId: ability.id, source: "luck-drop" };
      }
      return { ...reward, source: "luck-drop" };
    }
  }
  throw new Error("As chances da Luck Drop não incluem o resultado sorteado.");
}

function applyPaidDropReward(nextAccount, reward) {
  return grantSkillCardBonus(applyPaidDropRewardBase(nextAccount, reward), reward.bonusSkillCards);
}

function applyPaidDropRewardBase(nextAccount, reward) {
  if (reward.type === "skin-set") {
    const owned = new Set(nextAccount.ownedSkins);
    let coinsReward = 0;
    for (const skinId of reward.skinIds) {
      if (owned.has(skinId)) coinsReward += 500;
      else owned.add(skinId);
    }
    return { ...nextAccount, ownedSkins: [...owned], coins: nextAccount.coins + coinsReward };
  }
  if (reward.type === "coins") {
    return { ...nextAccount, coins: nextAccount.coins + reward.amount };
  }
  if (reward.type === "diamonds") {
    return { ...nextAccount, diamonds: nextAccount.diamonds + reward.amount };
  }
  if (reward.type === "charges") {
    const currentCharges = nextAccount.battlePass.startingAbilityCharges[reward.abilityId] || 0;
    const updatedCharges = currentCharges + reward.amount;
    if (!Number.isSafeInteger(updatedCharges)) throw new Error(t("rewardBalanceError"));
    return {
      ...nextAccount,
      battlePass: {
        ...nextAccount.battlePass,
        startingAbilityCharges: {
          ...nextAccount.battlePass.startingAbilityCharges,
          [reward.abilityId]: updatedCharges
        }
      }
    };
  }
  throw new Error("Recompensa inválida em uma Luck Drop.");
}

function rollSpecialLootBoxReward(owned) {
  const box = storeData.specialLootBox;
  const roll = crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * 100;
  let cumulative = 0;
  for (const skinId of box.skinIds) {
    cumulative += box.skinOdds;
    if (roll < cumulative) {
      if (owned.has(skinId)) {
        return { type: "coins", amount: 100, duplicateSkinId: skinId };
      }
      owned.add(skinId);
      return { type: "skin", skinId };
    }
  }
  for (const reward of box.coinRewards) {
    cumulative += reward.odds;
    if (roll < cumulative) return { type: "coins", amount: reward.amount };
  }
  throw new Error("As chances da Caixa Especial não incluem o resultado sorteado.");
}

function openSpecialLootSpin(quantity) {
  const maximumQuantity = storeData?.specialLootBox?.multiSpinMax;
  if (!account || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > maximumQuantity) return;
  if (!specialBoxIsActive()) {
    showToast(t("specialBoxUnavailable"));
    return;
  }
  pendingSpecialLootQuantity = quantity;
  const price = storeData.specialLootBox.priceDiamonds * quantity;
  $("#special-loot-confirm-copy").textContent = t("specialBoxConfirm")
    .replace("{amount}", String(quantity));
  $("#special-loot-balance").textContent = `${formatCurrencyBalance(account.diamonds)} ${t("diamonds")}`;
  $("#special-loot-cost").textContent = `${price.toLocaleString(language)} ${t("diamonds")}`;
  $("#special-loot-after").textContent = `${Math.max(0, account.diamonds - price).toLocaleString(language)} ${t("diamonds")}`;
  $("#special-loot-error").textContent = account.diamonds < price ? t("specialBoxInsufficient") : "";
  $("#confirm-special-loot").disabled = account.diamonds < price;
  $("#special-loot-confirmation").hidden = false;
  $("#special-loot-reveal").hidden = true;
  specialLootSpinInProgress = false;
  $("#special-loot-dialog").showModal();
}

function createSpecialLootResult(reward, index) {
  const card = document.createElement("article");
  card.className = "special-loot-result";
  card.style.animationDelay = `${index * 100}ms`;
  const visual = document.createElement("span");
  if (reward.type === "skin" || reward.type === "skin-set") {
    const skin = findSkin(reward.skinId || reward.skinIds[0]);
    visual.className = skinVisualClass(skin);
    visual.style.setProperty("--skin-color", skin.color);
    visual.style.setProperty("--accent-color", skin.accentColor || skin.color);
  } else if (reward.type === "charges") {
    visual.className = "luck-spin-coin";
    visual.textContent = "✦";
  } else if (reward.type === "diamonds") {
    visual.className = "luck-spin-coin";
    visual.textContent = "◇";
  } else {
    visual.className = "luck-spin-coin";
    visual.textContent = "N";
  }
  const name = document.createElement("strong");
  name.textContent = reward.type === "skin-set"
    ? localizedText(reward.setName)
    : reward.type === "skin"
      ? localizedText(findSkin(reward.skinId).name)
      : reward.type === "charges"
        ? `${reward.amount} · ${t(STARTING_ABILITIES.find((entry) => entry.id === reward.abilityId)?.title || "rewards")}`
        : `${reward.amount.toLocaleString(language)} ${t(reward.type === "diamonds" ? "diamonds" : "coins")}`;
  const rarity = document.createElement("small");
  if (reward.type === "charges") {
    rarity.textContent = t("rewards");
  } else {
    rarity.textContent = reward.type === "skin-set" || reward.type === "skin"
      ? localizedText(skinData.rarities[reward.rarity || findSkin(reward.skinId).rarity])
      : reward.duplicateSkinId ? t("specialBoxDuplicate") : t("rewards");
  }
  card.append(visual, name, rarity);
  if (reward.bonusSkillCards) {
    const bonus = document.createElement("small");
    bonus.textContent = `+${reward.bonusSkillCards} ${t("skillCards")}`;
    card.append(bonus);
  }
  if (reward.type === "skin-set") {
    const contents = document.createElement("small");
    contents.textContent = reward.skinIds.map((skinId) => localizedText(findSkin(skinId).name)).join(" · ");
    card.append(contents);
  }
  return card;
}

function createGiantRouletteResult(reward, index) {
  const card = document.createElement("article");
  card.className = "special-loot-result giant-roulette-result";
  card.style.animationDelay = `${index * 70}ms`;
  const visual = document.createElement("span");
  if (reward.type === "skin-set") {
    const skin = findSkin(reward.skinIds[0]);
    visual.className = skinVisualClass(skin);
    visual.style.setProperty("--skin-color", skin.color);
    visual.style.setProperty("--accent-color", skin.accentColor || skin.color);
  } else if (reward.type === "profile-frame") {
    const frame = profileFrameData.frames.find((entry) => entry.id === reward.frameId);
    visual.className = "giant-roulette-frame-visual";
    if (frame?.dataUri) visual.style.backgroundImage = `url("${frame.dataUri}")`;
  } else {
    visual.className = "luck-spin-coin";
    visual.textContent = reward.type === "ticket" ? "T" : "N";
  }
  const name = document.createElement("strong");
  name.textContent = reward.type === "skin-set" || reward.type === "profile-frame"
    ? localizedText(reward.name)
    : reward.type === "ticket"
      ? t("giantRouletteTicketsLabel")
      : reward.gold
        ? t("giantRouletteGoldLuck")
        : t("coins");
  const details = document.createElement("small");
  if (reward.duplicate && reward.type === "skin-set") {
    details.textContent = t("giantRouletteDuplicateSet")
      .replace("{amount}", String(reward.duplicateDiamonds));
  } else if (reward.duplicate && reward.type === "profile-frame") {
    details.textContent = t("giantRouletteDuplicateFrame")
      .replace("{amount}", String(reward.duplicateDiamonds));
  } else if (reward.type === "skin-set") {
    details.textContent = t("giantRouletteReceivedSet");
  } else if (reward.type === "profile-frame") {
    details.textContent = t("giantRouletteReceivedFrame");
  } else if (reward.type === "ticket") {
    details.textContent = t("giantRouletteReceivedTickets").replace("{amount}", String(reward.amount));
  } else {
    details.textContent = t("giantRouletteReceivedCoins")
      .replace("{amount}", reward.amount.toLocaleString(language));
  }
  card.append(visual, name, details);
  if (reward.bonusSkillCards) {
    const bonus = document.createElement("small");
    bonus.textContent = `+${reward.bonusSkillCards} ${t("skillCards")}`;
    card.append(bonus);
  }
  if (reward.type === "skin-set" && !reward.duplicate) {
    const contents = document.createElement("small");
    contents.textContent = reward.skinIds.map((skinId) => localizedText(findSkin(skinId).name)).join(" · ");
    card.append(contents);
  }
  return card;
}

function openGiantRouletteSpin(quantity) {
  const roulette = storeData?.giantRoulette;
  if (!account || !roulette || ![1, 10].includes(quantity) || giantRouletteSpinInProgress) return;
  if (!giantRouletteIsActive()) {
    showToast(t(Date.now() < Date.parse(roulette.startsAt) ? "giantRouletteBefore" : "giantRouletteEnded"));
    return;
  }
  pendingGiantRouletteQuantity = quantity;
  const payment = giantRoulettePayment(quantity, roulette, account);
  pendingGiantRouletteUsesTickets = payment.usesTickets;
  $("#giant-roulette-dialog-title").textContent = localizedText(roulette.title);
  $("#giant-roulette-confirm-copy").textContent = t("giantRouletteConfirm")
    .replace("{quantity}", String(quantity));
  $("#giant-roulette-balance-label").textContent = payment.usesTickets
    ? t("giantRouletteTicketsLabel")
    : t("diamonds");
  $("#giant-roulette-balance").textContent = payment.balance.toLocaleString(language);
  $("#giant-roulette-cost").textContent = payment.usesTickets
    ? t("giantRouletteTicketCost").replace("{amount}", String(payment.cost))
    : `${payment.cost.toLocaleString(language)} ${t("diamonds")}`;
  $("#giant-roulette-after").textContent = payment.usesTickets
    ? Math.max(0, payment.balance - payment.cost).toLocaleString(language)
    : `${(account.admEnabled ? ADM_BALANCE : Math.max(0, payment.balance - payment.cost)).toLocaleString(language)} ${t("diamonds")}`;
  $("#giant-roulette-error").textContent = "";
  $("#giant-roulette-wheel-status").textContent = "";
  renderGiantRouletteWheel(roulette);
  $("#cancel-giant-roulette").disabled = false;
  $("#confirm-giant-roulette").disabled = !payment.usesTickets &&
    !account.admEnabled && account.diamonds < payment.cost;
  $("#giant-roulette-confirmation").hidden = false;
  $("#giant-roulette-reveal").hidden = true;
  $("#giant-roulette-results").replaceChildren();
  $("#giant-roulette-dialog").showModal();
}

async function confirmGiantRouletteSpin() {
  const roulette = storeData?.giantRoulette;
  const quantity = pendingGiantRouletteQuantity;
  if (!account || !roulette || ![1, 10].includes(quantity) || giantRouletteSpinInProgress) return;
  if (!giantRouletteIsActive()) {
    $("#giant-roulette-dialog").close();
    showToast(t(Date.now() < Date.parse(roulette.startsAt) ? "giantRouletteBefore" : "giantRouletteEnded"));
    return;
  }
  if (pendingGiantRouletteUsesTickets && account.giantRouletteTickets < quantity) {
    $("#giant-roulette-error").textContent = t("giantRouletteInsufficient");
    return;
  }
  const payment = giantRoulettePayment(
    quantity, roulette, account, pendingGiantRouletteUsesTickets
  );
  if ((payment.usesTickets && account.giantRouletteTickets < quantity) ||
    (!payment.usesTickets && !account.admEnabled && account.diamonds < payment.cost)) {
    $("#giant-roulette-error").textContent = t("giantRouletteInsufficient");
    return;
  }
  const button = $("#confirm-giant-roulette");
  button.disabled = true;
  giantRouletteSpinInProgress = true;
  $("#cancel-giant-roulette").disabled = true;
  $("#giant-roulette-wheel-status").textContent = t("giantRouletteSpinning");
  let results;
  try {
    let updated = {
      ...account,
      diamonds: payment.usesTickets || account.admEnabled ? account.diamonds : account.diamonds - payment.cost,
      giantRouletteTickets: payment.usesTickets
        ? account.giantRouletteTickets - quantity
        : account.giantRouletteTickets
    };
    results = [];
    for (let index = 0; index < quantity; index++) {
      const applied = applyGiantRouletteReward(updated, rollSkillCardBonus(rollGiantRouletteReward()));
      updated = applied.account;
      results.push(applied.result);
    }
    if (!Number.isSafeInteger(updated.coins) || updated.coins > MAX_CURRENCY_BALANCE ||
      !Number.isSafeInteger(updated.diamonds) || updated.diamonds > MAX_CURRENCY_BALANCE) {
      throw new Error(t("rewardBalanceError"));
    }
    if (!Number.isInteger(results[results.length - 1]?.rouletteWheelIndex)) {
      throw new Error("O prêmio sorteado não corresponde a um setor da Roleta dos Gigantes.");
    }
    persistAccount(updated);
  } catch (error) {
    giantRouletteSpinInProgress = false;
    button.disabled = false;
    $("#cancel-giant-roulette").disabled = false;
    $("#giant-roulette-wheel-status").textContent = "";
    $("#giant-roulette-error").textContent = error.message;
    return;
  }
  await spinGiantRouletteWheel(results[results.length - 1].rouletteWheelIndex, roulette);
  giantRouletteSpinInProgress = false;
  $("#cancel-giant-roulette").disabled = false;
  $("#giant-roulette-wheel-status").textContent = "";
  $("#giant-roulette-results").replaceChildren(...results.map(createGiantRouletteResult));
  $("#giant-roulette-result-copy").textContent = t("vaultResultsTitle");
  $("#giant-roulette-confirmation").hidden = true;
  $("#giant-roulette-reveal").hidden = false;
  renderGiantRoulette();
}

function confirmSpecialLootSpin() {
  const quantity = pendingSpecialLootQuantity;
  const price = storeData.specialLootBox.priceDiamonds * quantity;
  if (!account || !specialBoxIsActive() || account.diamonds < price || specialLootSpinInProgress) return;
  const button = $("#confirm-special-loot");
  button.disabled = true;
  specialLootSpinInProgress = true;
  $("#special-loot-error").textContent = "";
  try {
    const purchased = {
      ...account,
      diamonds: account.admEnabled ? ADM_BALANCE : account.diamonds - price
    };
    const { account: nextAccount, item } = addVaultItem(purchased, "special-box", quantity);
    persistAccount(recordBadge(nextAccount, "first-diamond-purchase"));
    $("#special-loot-dialog").close();
    pendingSpecialLootQuantity = 0;
    specialLootSpinInProgress = false;
    promptVaultAcquisition(item, quantity);
  } catch (error) {
    specialLootSpinInProgress = false;
    $("#special-loot-error").textContent = error.message;
    button.disabled = account?.diamonds < price;
  }
}

function rollMissionLuckDropReward() {
  const drop = storeData.missionLuckDrop;
  const roll = crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * 100;
  let cumulative = 0;
  for (const amount of [1, 3, 5, 7]) {
    cumulative += drop.chargeOdds[amount];
    if (roll < cumulative) {
      const ability = STARTING_ABILITIES[
        Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * STARTING_ABILITIES.length)
      ];
      return { type: "charges", amount, abilityId: ability.id, rarity: "common", source: "mission" };
    }
  }
  for (const reward of drop.coinRewards) {
    cumulative += reward.odds;
    if (roll < cumulative) {
      return { type: "coins", amount: reward.amount, rarity: "common", source: "mission" };
    }
  }
  throw new Error("A Luck Drop de missão não possui uma recompensa para esta chance.");
}

function rollLuckDayDropReward() {
  const rewards = storeData?.neonLoginEvent?.luckDayRewards;
  if (!Array.isArray(rewards) || !rewards.length) {
    throw new Error("A Luck Day não possui recompensas configuradas.");
  }
  const roll = crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * 100;
  let cumulative = 0;
  for (const reward of rewards) {
    cumulative += reward.odds;
    if (roll < cumulative) {
      return {
        ...reward,
        rarity: reward.odds <= 0.5 ? "legendary" : reward.odds <= 1.2 ? "epic" : "common",
        source: "login-event"
      };
    }
  }
  throw new Error("As chances da Luck Day não incluem o resultado sorteado.");
}

function createLuckDropTile(reward, winner = false) {
  const tile = document.createElement("div");
  tile.className = `luck-spin-tile rarity-${reward.rarity || "common"}${winner ? " winner" : ""}`;
  const rarity = skinData.rarities[reward.rarity || "common"];
  tile.style.setProperty("--rarity-color", rarity.color);
  const visual = document.createElement("span");
  if (reward.type === "charges") {
    visual.className = "luck-spin-coin";
    visual.textContent = "✦";
  } else if (reward.type === "skin") {
    const skin = findSkin(reward.skinId);
    visual.className = skinVisualClass(skin);
    visual.style.setProperty("--skin-color", skin.color);
  } else {
    visual.className = "luck-spin-coin";
    visual.textContent = reward.type === "diamonds" ? "◇" : "N";
  }
  const label = document.createElement("strong");
  label.textContent = reward.type === "skin"
    ? localizedText(findSkin(reward.skinId).name)
    : reward.type === "charges"
      ? `${reward.amount} · ${t(STARTING_ABILITIES.find((ability) => ability.id === reward.abilityId).title)}`
      : `${reward.amount.toLocaleString(language)} ${t(reward.type === "diamonds" ? "diamonds" : "coins")}`;
  const tier = document.createElement("small");
  tier.textContent = localizedText(rarity);
  tile.append(visual, label, tier);
  if (reward.bonusSkillCards) {
    const bonus = document.createElement("small");
    bonus.textContent = `+${reward.bonusSkillCards} ${t("skillCards")}`;
    tile.append(bonus);
  }
  return tile;
}

function showLuckDropResult(reward) {
  clearInterval(luckTickTimer);
  playSound("reward");
  const visual = $("#luck-drop-result-visual");
  visual.className = "luck-result-visual";
  visual.replaceChildren();
  if (reward.type === "charges") {
    visual.textContent = "✦";
    const ability = STARTING_ABILITIES.find((entry) => entry.id === reward.abilityId);
    $("#luck-drop-result-copy").textContent = t("missionDropChargesReward")
      .replace("{amount}", String(reward.amount))
      .replace("{ability}", t(ability.title));
  } else if (reward.type === "diamonds") {
    visual.textContent = "◇";
    $("#luck-drop-result-copy").textContent = t("luckDayDropResult")
      .replace("{amount}", reward.amount.toLocaleString(language));
  } else if (reward.type === "skin") {
    const skin = findSkin(reward.skinId);
    const rarity = skinData.rarities[reward.rarity];
    const skinVisual = document.createElement("span");
    skinVisual.className = skinVisualClass(skin);
    skinVisual.style.setProperty("--skin-color", skin.color);
    visual.classList.add("skin-reward");
    visual.style.setProperty("--rarity-color", rarity.color);
    visual.style.setProperty("--skin-color", skin.color);
    visual.append(skinVisual);
    $("#luck-drop-result-copy").textContent = t(reward.source === "pass"
      ? "battlePassDropResultSkin"
      : "luckDropSkinReward")
      .replace("{name}", localizedText(skin.name))
      .replace("{rarity}", localizedText(rarity));
  } else {
    visual.textContent = "N";
    $("#luck-drop-result-copy").textContent = reward.source === "mission"
      ? t("missionDropCoinsReward").replace("{amount}", reward.amount.toLocaleString(language))
      : reward.source === "pass"
        ? t("battlePassDropResultCoins").replace("{amount}", reward.amount.toLocaleString(language))
        : reward.source === "login-event"
          ? t("loginEventRewardCoins").replace("{amount}", reward.amount.toLocaleString(language))
          : t("luckDropCoinsReward")
            .replace("{amount}", reward.amount.toLocaleString(language))
            .replace("{rarity}", localizedText(skinData.rarities[reward.rarity]));
  }
  if (reward.bonusSkillCards) {
    $("#luck-drop-result-copy").textContent += ` · +${reward.bonusSkillCards} ${t("skillCards")}`;
  }
  $("#luck-drop-result-title").textContent = t("luckDropOpened");
  $("#luck-revealed-result").hidden = false;
  $("#spin-luck-drop").hidden = true;
  $("#close-luck-drop-result").textContent = t("close");
  $("#close-luck-drop-result").disabled = false;
  luckSpinInProgress = false;
}

function startLuckDropSpin(reward, dropKind = "store") {
  const track = $("#luck-spin-track");
  const windowElement = $("#luck-spin-window");
  const winnerIndex = 24;
  const previews = dropKind === "mission"
    ? [
      ...[1, 3, 5, 7].flatMap((amount) => STARTING_ABILITIES.map((ability) => ({
        type: "charges", amount, abilityId: ability.id, rarity: "common"
      }))),
      ...storeData.missionLuckDrop.coinRewards.map((entry) => ({
        type: "coins", amount: entry.amount, rarity: "common"
      }))
    ]
    : dropKind === "pass"
      ? ["common", "uncommon", "rare", "epic", "legendary"]
        .flatMap((rarity) => getBattlePassDropEligibleSkins(rarity))
        .map((skin) => ({ type: "skin", skinId: skin.id, rarity: skin.rarity, source: "pass" }))
      : dropKind === "login"
        ? storeData.neonLoginEvent.luckDayRewards.map((reward) => ({
          ...reward,
          rarity: reward.odds <= 0.5 ? "legendary" : reward.odds <= 1.2 ? "epic" : "common",
          source: "login-event"
        }))
        : ["common", "uncommon", "rare", "epic", "legendary"]
          .flatMap((rarity) => getLuckDropEligibleSkins(rarity))
          .map((skin) => ({ type: "skin", skinId: skin.id, rarity: skin.rarity }));
  if (dropKind === "pass") {
    for (const [rarity, amount] of Object.entries(battlePassData.luckDrop.coinRewards || {})) {
      previews.push({ type: "coins", amount, rarity, source: "pass" });
    }
    for (const rarity of ["rare", "epic", "legendary"]) {
      if (getBattlePassDropEligibleSkins(rarity).length) continue;
      previews.push({
        type: "coins", amount: battlePassData.luckDrop.duplicateCoins, rarity, source: "pass"
      });
    }
  } else if (dropKind !== "mission" && dropKind !== "login") {
    for (const [rarity, amount] of Object.entries(storeData.luckDrop.coinRewards)) {
      previews.push({ type: "coins", amount, rarity });
    }
  }
  const tiles = Array.from({ length: 31 }, () =>
    previews[Math.floor(Math.random() * previews.length)]
  );
  tiles[winnerIndex] = reward;
  track.replaceChildren(...tiles.map((item, index) => createLuckDropTile(item, index === winnerIndex)));
  track.style.transition = "none";
  $("#luck-drop-result-title").textContent = t("luckDropSpinning");
  $("#luck-drop-confirmation").hidden = true;
  $("#luck-spin-window").hidden = false;
  $("#luck-revealed-result").hidden = true;
  $("#spin-luck-drop").hidden = true;
  $("#close-luck-drop-result").disabled = true;
  luckSpinInProgress = true;
  playSound("menu");
  clearInterval(luckTickTimer);
  luckTickTimer = setInterval(() => playSound("tick"), 260);
  const reducedMotion = settings.quality === "minimum" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = reducedMotion ? 1100 : 5200;
  const tileWidth = track.firstElementChild.getBoundingClientRect().width;
  const tileGap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
  const tilePadding = Number.parseFloat(getComputedStyle(track).paddingLeft) || 0;
  const offset = tilePadding + (winnerIndex * (tileWidth + tileGap)) +
    tileWidth / 2 - windowElement.clientWidth / 2;
  const travelDistance = (tileWidth + tileGap) * 18;
  track.style.transform = `translateX(-${offset + travelDistance}px)`;
  track.offsetWidth;
  let completed = false;
  const startPosition = -(offset + travelDistance);
  const endPosition = -Math.max(0, offset);
  let animationStartedAt = null;
  const finish = () => {
    if (completed) return;
    completed = true;
    clearTimeout(luckSpinTimeout);
    cancelAnimationFrame(luckSpinAnimationId);
    track.style.transform = `translateX(${endPosition}px)`;
    showLuckDropResult(reward);
  };
  const animate = (timestamp) => {
    if (completed) return;
    if (animationStartedAt === null) animationStartedAt = timestamp;
    const progress = Math.min(1, (timestamp - animationStartedAt) / duration);
    const easedProgress = 1 - (1 - progress) ** 3;
    const position = startPosition + (endPosition - startPosition) * easedProgress;
    track.style.transform = `translateX(${position}px)`;
    if (progress >= 1) finish();
    else luckSpinAnimationId = requestAnimationFrame(animate);
  };
  luckSpinTimeout = setTimeout(finish, duration + 1500);
  luckSpinAnimationId = requestAnimationFrame(animate);
}

function openLuckDrop() {
  openStoreDrop("luckDrop");
}

function openStarsDrop() {
  openStoreDrop("starsDrop", Number($("#stars-drop-quantity").value));
}

function openStoreDrop(dropKind, requestedQuantity = 1) {
  const drop = storeData?.[dropKind];
  if (!account || !drop) return;
  const isStarsDrop = dropKind === "starsDrop";
  if (isStarsDrop && !starsDropIsActive()) {
    showToast(t(Date.now() < Date.parse(drop.startsAt) ? "starsDropUnavailable" : "starsDropEnded"));
    return;
  }
  const currency = isStarsDrop ? "diamonds" : "coins";
  const unitPrice = isStarsDrop ? drop.priceDiamonds : drop.priceCoins;
  if (account[currency] < unitPrice) {
    showToast(t(isStarsDrop ? "insufficientDiamonds" : "luckDropInsufficientCoins"));
    return;
  }
  pendingStoreDropKind = dropKind;
  $("#luck-drop-result-title").textContent = t(dropKind === "starsDrop"
    ? "starsDropConfirmTitle"
    : "luckDropConfirmTitle");
  $("#luck-drop-confirm-hint").textContent = t(dropKind === "starsDrop"
    ? "starsDropConfirmHint"
    : "luckDropConfirmHint");
  $("#luck-drop-confirmation").hidden = false;
  $("#luck-spin-window").hidden = true;
  $("#luck-revealed-result").hidden = true;
  $("#luck-drop-quantity").max = String(drop.multiSpinMax);
  const quantity = Number.isSafeInteger(requestedQuantity) &&
    requestedQuantity >= 1 && requestedQuantity <= drop.multiSpinMax
    ? requestedQuantity
    : 1;
  $("#luck-drop-quantity").value = String(quantity);
  updateLuckDropQuantity();
  $("#luck-drop-balance").textContent = `${account[currency].toLocaleString(language)} ${t(currency)}`;
  $("#close-luck-drop-result").textContent = t("cancel");
  $("#close-luck-drop-result").disabled = false;
  $("#spin-luck-drop").hidden = false;
  luckSpinInProgress = false;
  $("#luck-drop-result-dialog").showModal();
}

function updateLuckDropQuantity() {
  const quantity = Number($("#luck-drop-quantity").value);
  const drop = storeData[pendingStoreDropKind];
  const isStarsDrop = pendingStoreDropKind === "starsDrop";
  const currency = isStarsDrop ? "diamonds" : "coins";
  const unitPrice = isStarsDrop ? drop.priceDiamonds : drop.priceCoins;
  const price = unitPrice * quantity;
  pendingLuckDropQuantity = quantity;
  $("#luck-drop-quantity-value").textContent = String(quantity);
  if (pendingStoreDropKind === "starsDrop") {
    $("#stars-drop-quantity").value = String(quantity);
    updateStarsDropQuantity();
  }
  $("#luck-drop-price").textContent = `${price.toLocaleString(language)} ${t(currency)}`;
  $("#spin-luck-drop").textContent = quantity === 1
    ? t("spinLuckDrop").replace("{amount}", price.toLocaleString(language))
    : t("spinLuckDropMultiple")
      .replace("{quantity}", String(quantity))
      .replace("{amount}", price.toLocaleString(language));
  $("#spin-luck-drop").disabled = account[currency] < price || quantity > drop.multiSpinMax ||
    (isStarsDrop && !starsDropIsActive());
}

function openMissionLuckDrop() {
  const item = normalizeVaultItems(account?.vaultItems).find((entry) => entry.type === "mission-drop");
  if (!item) {
    if (account) showToast(t("missionDropNoCredits"));
    return;
  }
  selectedVaultItemId = item.id;
  showScreen("vault");
}

function createLootOddsCard(label, odds, skinIds = []) {
  const card = document.createElement("article");
  card.className = "luck-drop-odds-card";
  const heading = document.createElement("strong");
  heading.textContent = label;
  const chance = document.createElement("small");
  chance.textContent = t("dropOddsSummary").replace("{reward}", "").replace(" · ", "")
    .replace("{odds}", String(odds)).trim();
  card.append(heading, chance);
  if (skinIds.length) {
    const skins = document.createElement("div");
    skins.className = "luck-drop-odds-skins";
    for (const skinId of skinIds) {
      const skin = findSkin(skinId);
      if (!skin) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "loot-skin-preview-button";
      button.dataset.lootSkinPreview = skin.id;
      const visual = document.createElement("span");
      visual.className = skinVisualClass(skin);
      visual.style.setProperty("--skin-color", skin.color);
      visual.style.setProperty("--accent-color", skin.accentColor || skin.color);
      const name = document.createElement("span");
      name.textContent = localizedText(skin.name);
      button.append(visual, name);
      skins.append(button);
    }
    card.append(skins);
  }
  return card;
}

function appendSkillCardOdds(cards) {
  if (!isVersion12BannerAvailable()) return;
  for (const reward of storeData?.skillCardDrop?.rewards || []) {
    cards.push(createLootOddsCard(skillCardRewardLabel(reward.amount), skillCardBonusChance(reward)));
  }
}

function openLootSkinPreview(skinId) {
  const skin = findSkin(skinId);
  if (!skin) return;
  const visual = $("#loot-skin-preview-visual");
  visual.replaceChildren();
  const preview = document.createElement("span");
  preview.className = skinVisualClass(skin);
  preview.style.setProperty("--skin-color", skin.color);
  preview.style.setProperty("--accent-color", skin.accentColor || skin.color);
  preview.style.setProperty("--skin-opacity", String(skin.opacity ?? 1));
  visual.append(preview);
  $("#loot-skin-preview-title").textContent = localizedText(skin.name);
  $("#loot-skin-preview-rarity").textContent = localizedText(skinData.rarities[skin.rarity]);
  $("#loot-skin-preview-description").textContent = localizedText(skin.description);
  $("#loot-skin-preview-attribute").textContent = skin.attributes
    ? localizedText(skin.attributes)
    : "";
  $("#loot-skin-preview-dialog").showModal();
}

function openLuckDropInfo(dropKind = "stars") {
  if (!storeData || !skinData) return;
  const list = $("#luck-drop-info-list");
  const cards = [];
  if (dropKind === "mission") {
    $("#luck-drop-info-title").textContent = t("missionDropSection");
    for (const amount of [1, 3, 5, 7]) {
      cards.push(createLootOddsCard(
        t("dropChargeOdds").replace("{amount}", String(amount)),
        storeData.missionLuckDrop.chargeOdds[amount]
      ));
    }
    for (const reward of storeData.missionLuckDrop.coinRewards) {
      cards.push(createLootOddsCard(
        `${reward.amount.toLocaleString(language)} ${t("coins")}`,
        reward.odds
      ));
    }
  } else if (dropKind === "special-box") {
    const box = storeData.specialLootBox;
    $("#luck-drop-info-title").textContent = t("specialBoxTitle");
    for (const skinId of box.skinIds) {
      const skin = findSkin(skinId);
      cards.push(createLootOddsCard(localizedText(skin.name), box.skinOdds, [skinId]));
    }
    for (const reward of box.coinRewards) {
      cards.push(createLootOddsCard(
        `${reward.amount.toLocaleString(language)} ${t("coins")}`,
        reward.odds
      ));
    }
  } else if (dropKind === "luck-drop") {
    const rewards = storeData.luckDrop.shopRewards;
    $("#luck-drop-info-title").textContent = t("luckDropTitle");
    for (const reward of rewards) {
      if (reward.type === "skin-set") {
        cards.push(createLootOddsCard(localizedText(reward.name), reward.odds, reward.skinIds));
      } else {
        const label = reward.type === "charges"
          ? t("dropChargeOdds").replace("{amount}", String(reward.amount))
          : `${reward.amount.toLocaleString(language)} ${t("coins")}`;
        cards.push(createLootOddsCard(label, reward.odds));
      }
    }
  } else {
    const drop = storeData.starsDrop;
    $("#luck-drop-info-title").textContent = t("starsDropTitle");
    for (const set of drop.planetSets) {
      cards.push(createLootOddsCard(localizedText(set.name), set.odds, set.skinIds));
    }
    for (const reward of drop.rewards) {
      const label = reward.type === "charges"
        ? t("dropChargeOdds").replace("{amount}", String(reward.amount))
        : `${reward.amount.toLocaleString(language)} ${t(reward.type)}`;
      cards.push(createLootOddsCard(label, reward.odds));
    }
  }
  appendSkillCardOdds(cards);
  list.replaceChildren(...cards);
  $("#luck-drop-info-dialog").showModal();
}

function openGiantRouletteInfo() {
  const roulette = storeData?.giantRoulette;
  if (!roulette) return;
  const cards = [];
  for (const reward of roulette.rewards) {
    if (reward.type === "skin-set") {
      cards.push(createLootOddsCard(localizedText(reward.name), reward.odds, reward.skinIds));
    } else if (reward.type === "ticket") {
      cards.push(createLootOddsCard(
        t("giantRouletteTicketCost").replace("{amount}", String(reward.amount)),
        reward.odds
      ));
    } else if (reward.type === "profile-frame") {
      cards.push(createLootOddsCard(localizedText(reward.name), reward.odds));
    } else if (reward.type === "gold") {
      for (const goldReward of reward.rewards) {
        const totalOdds = reward.odds * goldReward.odds / 100;
        cards.push(createLootOddsCard(
          `${goldReward.amount.toLocaleString(language)} ${t("coins")} · ${goldReward.odds}% da Luck Ouro`,
          totalOdds
        ));
      }
    }
  }
  $("#luck-drop-info-title").textContent = localizedText(roulette.title);
  $("#luck-drop-info-list").replaceChildren(...cards);
  $("#luck-drop-info-dialog").showModal();
}

function confirmLuckDropSpin() {
  const drop = storeData?.[pendingStoreDropKind];
  if (!account || !drop || luckSpinInProgress) return;
  const isStarsDrop = pendingStoreDropKind === "starsDrop";
  const currency = isStarsDrop ? "diamonds" : "coins";
  const unitPrice = isStarsDrop ? drop.priceDiamonds : drop.priceCoins;
  const quantity = pendingLuckDropQuantity;
  const price = unitPrice * quantity;
  if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > drop.multiSpinMax) return;
  if (isStarsDrop && !starsDropIsActive()) {
    $("#luck-drop-result-dialog").close();
    showToast(t(Date.now() < Date.parse(drop.startsAt) ? "starsDropUnavailable" : "starsDropEnded"));
    return;
  }
  if (account[currency] < price) {
    $("#luck-drop-result-dialog").close();
    showToast(t(isStarsDrop ? "insufficientDiamonds" : "luckDropInsufficientCoins"));
    return;
  }
  try {
    let updated = {
      ...account,
      [currency]: account.admEnabled
        ? ADM_BALANCE
        : account[currency] - price
    };
    const rewards = Array.from({ length: quantity }, () => rollSkillCardBonus(
      pendingStoreDropKind === "starsDrop" ? rollStarsDropReward() : rollStoreLuckDropReward()
    ));
    for (const reward of rewards) updated = applyPaidDropReward(updated, reward);
    updated.luckDropsOpened += quantity;
    if (!Number.isSafeInteger(updated.coins) || !Number.isSafeInteger(updated.diamonds) ||
      !Number.isSafeInteger(updated.luckDropsOpened)) {
      throw new Error(t("rewardBalanceError"));
    }
    updated = recordBadge(updated, isStarsDrop ? "first-diamond-purchase" : "first-coin-purchase");
    persistAccount(updated);
    if (!isStarsDrop) recordMissionMetric("coinsSpent", price);
    $("#luck-drop-result-dialog").close();
    pendingLuckDropQuantity = 1;
    const resultTitle = pendingStoreDropKind === "starsDrop"
      ? localizedText(storeData.starsDrop.title)
      : t("luckDropTitle");
    pendingStoreDropKind = "luckDrop";
    showVaultResults({ type: "luck-drop" }, rewards);
    $("#vault-results-title").textContent = resultTitle;
  } catch (error) {
    showToast(error.message);
  }
}

function openDiamondPurchase(packageId) {
  const pack = storeData?.diamondPackages.find((entry) => entry.id === packageId);
  if (!pack || !account) return;
  pendingDiamondPackageId = pack.id;
  $("#diamond-purchase-title").textContent = t("diamondPurchaseTitle")
    .replace("{amount}", pack.diamonds.toLocaleString(language));
  $("#diamond-purchase-cost").textContent =
    `${formatMoneyVoid(pack.priceMoneyVoid)} · ${t("neonBankSiteTitle")}`;
  $("#diamond-purchase-after").textContent =
    `${formatMoneyVoid(Math.max(0, moneyVoid - pack.priceMoneyVoid))} · ${t("neonBankSiteTitle")}`;
  $("#diamond-purchase-error").textContent = moneyVoid < pack.priceMoneyVoid ? t("insufficientMoneyVoid") : "";
  $("#confirm-diamond-purchase").disabled = moneyVoid < pack.priceMoneyVoid;
  $("#diamond-purchase-dialog").showModal();
}

function openDiamondSkinPurchase(offerId) {
  const offer = storeData?.diamondSkins?.find((entry) => entry.id === offerId);
  const skin = offer && skinData.categories[offer.category]?.find((entry) => entry.id === offer.skinId);
  if (!offer || !skin || !account || ownedSkins.has(skin.id)) return;
  pendingDiamondSkinId = offer.id;
  $("#diamond-skin-purchase-title").textContent = localizedText(skin.name);
  $("#diamond-skin-purchase-balance").textContent = formatCurrencyBalance(diamonds);
  $("#diamond-skin-purchase-cost").textContent = `${offer.priceDiamonds.toLocaleString(language)} ${t("diamonds")}`;
  $("#diamond-skin-purchase-after").textContent =
    `${Math.max(0, diamonds - offer.priceDiamonds).toLocaleString(language)} ${t("diamonds")}`;
  $("#diamond-skin-purchase-error").textContent =
    diamonds < offer.priceDiamonds ? t("diamondSkinInsufficient") : "";
  $("#confirm-diamond-skin-purchase").disabled = diamonds < offer.priceDiamonds;
  $("#diamond-skin-purchase-dialog").showModal();
}

function purchaseDiamondSkin() {
  const offer = storeData?.diamondSkins?.find((entry) => entry.id === pendingDiamondSkinId);
  const skin = offer && skinData.categories[offer.category]?.find((entry) => entry.id === offer.skinId);
  if (!offer || !skin || !account) return;
  const button = $("#confirm-diamond-skin-purchase");
  button.disabled = true;
  try {
    if (ownedSkins.has(skin.id)) throw new Error(t("diamondSkinOwned"));
    if (diamonds < offer.priceDiamonds) throw new Error(t("diamondSkinInsufficient"));
    persistAccount(recordBadge({
      ...account,
      diamonds: account.diamonds - offer.priceDiamonds,
      ownedSkins: [...account.ownedSkins, skin.id]
    }, "first-diamond-purchase"));
    $("#diamond-skin-purchase-dialog").close();
    pendingDiamondSkinId = null;
    showToast(t("diamondSkinPurchased"));
  } catch (error) {
    $("#diamond-skin-purchase-error").textContent = error.message;
    button.disabled = false;
  }
}

function openYearEndPackPurchase() {
  const pack = storeData?.yearEndPack;
  if (!account || !pack) return;
  if (!yearEndPackIsActive()) {
    showToast(t("yearEndPackUnavailable"));
    return;
  }
  if (pack.items.every((item) => ownedSkins.has(item.skinId))) {
    showToast(t("yearEndPackOwned"));
    return;
  }
  $("#year-end-pack-balance").textContent = formatCurrencyBalance(account.diamonds);
  $("#year-end-pack-cost").textContent = `${pack.priceDiamonds.toLocaleString(language)} ${t("diamonds")}`;
  $("#year-end-pack-after").textContent =
    `${Math.max(0, account.diamonds - pack.priceDiamonds).toLocaleString(language)} ${t("diamonds")}`;
  $("#year-end-pack-error").textContent =
    account.diamonds < pack.priceDiamonds ? t("yearEndPackInsufficient") : "";
  $("#confirm-year-end-pack").disabled = account.diamonds < pack.priceDiamonds;
  $("#year-end-pack-purchase-dialog").showModal();
}

function openUncommonPackPurchase() {
  const pack = storeData?.uncommonPack;
  if (!account || !pack) return;
  if (pack.items.every((item) => ownedSkins.has(item.skinId))) {
    showToast(t("uncommonPackOwned"));
    return;
  }
  $("#uncommon-pack-balance").textContent = formatCurrencyBalance(account.coins);
  $("#uncommon-pack-cost").textContent = `${pack.priceCoins.toLocaleString(language)} ${t("coins")}`;
  $("#uncommon-pack-after").textContent =
    `${Math.max(0, account.coins - pack.priceCoins).toLocaleString(language)} ${t("coins")}`;
  $("#uncommon-pack-error").textContent =
    account.coins < pack.priceCoins ? t("uncommonPackInsufficient") : "";
  $("#confirm-uncommon-pack").disabled = account.coins < pack.priceCoins;
  $("#uncommon-pack-purchase-dialog").showModal();
}

function purchaseUncommonPack() {
  const pack = storeData?.uncommonPack;
  if (!account || !pack) return;
  const button = $("#confirm-uncommon-pack");
  button.disabled = true;
  try {
    const missingItems = pack.items.filter((item) => !ownedSkins.has(item.skinId));
    if (!missingItems.length) throw new Error(t("uncommonPackOwned"));
    if (account.coins < pack.priceCoins) throw new Error(t("uncommonPackInsufficient"));
    const updatedAccount = recordBadge({
      ...account,
      coins: account.admEnabled ? ADM_BALANCE : account.coins - pack.priceCoins,
      ownedSkins: [...new Set([...account.ownedSkins, ...missingItems.map((item) => item.skinId)])]
    }, "first-coin-purchase");
    persistAccount(updatedAccount);
    recordMissionMetric("coinsSpent", pack.priceCoins);
    $("#uncommon-pack-purchase-dialog").close();
    showToast(t("uncommonPackPurchased"));
    renderStore();
  } catch (error) {
    $("#uncommon-pack-error").textContent = error.message;
    button.disabled = account.coins < pack.priceCoins;
  }
}

function purchaseYearEndPack() {
  const pack = storeData?.yearEndPack;
  if (!account || !pack) return;
  const button = $("#confirm-year-end-pack");
  button.disabled = true;
  try {
    if (!yearEndPackIsActive()) throw new Error(t("yearEndPackUnavailable"));
    if (pack.items.every((item) => ownedSkins.has(item.skinId))) throw new Error(t("yearEndPackOwned"));
    if (account.diamonds < pack.priceDiamonds) throw new Error(t("yearEndPackInsufficient"));
    const updatedAccount = recordBadge({
      ...account,
      diamonds: account.diamonds - pack.priceDiamonds,
      ownedSkins: [...new Set([...account.ownedSkins, ...pack.items.map((item) => item.skinId)])]
    }, "first-diamond-purchase");
    persistAccount(updatedAccount);
    $("#year-end-pack-purchase-dialog").close();
    showToast(t("yearEndPackPurchased"));
    renderStore();
  } catch (error) {
    $("#year-end-pack-error").textContent = error.message;
    button.disabled = account.diamonds < pack.priceDiamonds;
  }
}

async function purchaseDiamonds() {
  const pack = storeData?.diamondPackages.find((entry) => entry.id === pendingDiamondPackageId);
  if (!pack || !account) return;
  const ownerId = account.id;
  const button = $("#confirm-diamond-purchase");
  button.disabled = true;
  try {
    if (moneyVoid < pack.priceMoneyVoid) throw new Error(t("insufficientMoneyVoid"));
    if (account.cloudUid) {
      const response = await cloudRequest("/api/neon-store/game-purchase", {
        method: "POST",
        body: { productId: pack.id }
      });
      if (account?.id !== ownerId) return;
      persistAccount({ ...account, ...response.state });
    } else {
      if (!Number.isSafeInteger(account.diamonds + pack.diamonds)) throw new Error(t("rewardBalanceError"));
      persistAccount({
        ...account,
        moneyVoid: account.moneyVoid - pack.priceMoneyVoid,
        diamonds: account.diamonds + pack.diamonds
      });
    }
    $("#diamond-purchase-dialog").close();
    pendingDiamondPackageId = null;
    showToast(t("diamondsPurchased"));
  } catch (error) {
    $("#diamond-purchase-error").textContent = error.message;
    button.disabled = false;
  }
}

async function claimNeonStoreInboxReward(rewardId) {
  const reward = account?.inbox.rewards.find((entry) => entry.id === rewardId);
  if (!reward || reward.source !== "neon-store" || reward.claimed || !account.cloudUid) return;
  const ownerUid = account.cloudUid;
  try {
    const hadPremium = account.battlePass.premium;
    const response = await cloudRequest("/api/neon-store/claim", {
      method: "POST",
      body: { rewardId }
    });
    if (account?.cloudUid !== ownerUid) return;
    let updatedAccount = normalizeAccount({ ...account, ...response.state });
    const activatedPass = reward.type === "premium-pass-voucher" &&
      !hadPremium && updatedAccount.battlePass.premium;
    if (activatedPass) {
      updatedAccount = grantBattlePassRewardsThrough(
        updatedAccount, "premium", updatedAccount.battlePass.level
      );
    }
    persistAccount(updatedAccount);
    if (activatedPass) {
      showPassUnlockAnimation();
      showToast(t("battlePassPurchased"));
    } else if (reward.type === "premium-pass-voucher") {
      showToast(t("battlePassVoucherStored"));
    } else {
      showToast(t("rewardClaimed"));
    }
  } catch (error) {
    showToast(error.message);
  }
}

function claimInboxReward(rewardId) {
  const reward = account?.inbox.rewards.find((entry) => entry.id === rewardId);
  if (!reward || !["promo-code", "admin", "friend-gift", "neon-store"].includes(reward.source) || reward.claimed) return;
  if (reward.source === "neon-store") {
    void claimNeonStoreInboxReward(rewardId);
    return;
  }
  try {
    let updatedReward = { ...reward, claimed: true, claimedAt: Date.now() };
    let changes = {};
    if (reward.type === "coins") {
      changes.coins = account.coins + reward.amount;
      if (!Number.isSafeInteger(changes.coins)) throw new Error(t("rewardBalanceError"));
    } else if (reward.type === "diamonds") {
      changes.diamonds = account.diamonds + reward.amount;
      if (!Number.isSafeInteger(changes.diamonds)) throw new Error(t("rewardBalanceError"));
    } else if (reward.type === "skin") {
      const skinExists = skinCategories.some((category) =>
        skinData.categories[category].some((skin) => skin.id === reward.skinId)
      );
      if (!skinExists) throw new Error(t("backupInvalid"));
      if (account.ownedSkins.includes(reward.skinId)) {
        updatedReward = {
          ...updatedReward,
          type: "coins",
          amount: reward.fallbackCoins,
          source: "promo-code",
          convertedDuplicate: true
        };
        changes.coins = account.coins + reward.fallbackCoins;
        if (!Number.isSafeInteger(changes.coins)) throw new Error(t("rewardBalanceError"));
      } else {
        changes.ownedSkins = [...account.ownedSkins, reward.skinId];
      }
    } else if (reward.type === "profile-frame") {
      if (!profileFrameData?.frames.some((frame) => frame.id === reward.frameId)) {
        throw new Error(t("backupInvalid"));
      }
      changes.ownedProfileFrames = [...new Set([...account.ownedProfileFrames, reward.frameId])];
    } else if (reward.type === "badge") {
      if (!badgeData?.badges.some((badge) => badge.id === reward.badgeId)) {
        throw new Error(t("backupInvalid"));
      }
      changes.badges = { ...account.badges, [reward.badgeId]: account.badges[reward.badgeId] || Date.now() };
    } else if (reward.type === "name-color") {
      if (!Object.hasOwn(NAME_COLORS, reward.color)) throw new Error(t("backupInvalid"));
      changes.ownedNameColors = [...new Set([...account.ownedNameColors, reward.color])];
    } else {
      throw new Error(t("backupInvalid"));
    }
    const updatedRewards = account.inbox.rewards.map((entry) =>
      entry.id === rewardId ? updatedReward : entry
    );
    const updatedAccount = {
      ...account,
      ...changes,
      inbox: { ...account.inbox, rewards: updatedRewards }
    };
    persistAccount(reward.type === "badge" ? recordBadge(updatedAccount, reward.badgeId) : updatedAccount);
    showToast(t("rewardClaimed"));
  } catch (error) {
    showToast(error.message);
  }
}

function openGameSite(sitePath) {
  const allowedSites = new Set([
    "SITES/request-admin.html",
    "SITES/master.html",
    "SITES/loja-neon.html",
    "SITES/banco-neon.html",
    "SITES/balanceamento-neon-01/index.html"
  ]);
  if (!allowedSites.has(sitePath)) throw new Error("Site interno inválido.");
  $("#game-site-frame").src = sitePath;
  $("#game-site-dialog").showModal();
}

function openUsernameChangeDialog() {
  if (!account?.cloudUid) {
    showToast(t("usernameChangeCloudRequired"));
    return;
  }
  const form = $("#username-change-form");
  form.reset();
  form.elements.username.value = account.username || "";
  $("#username-change-status").textContent = "";
  $("#username-change-dialog").showModal();
}

async function submitUsernameChange(event) {
  event.preventDefault();
  if (!account?.cloudUid) return;
  const form = event.currentTarget;
  const username = form.elements.username.value.trim();
  const button = $("#confirm-username-change");
  button.disabled = true;
  $("#username-change-status").textContent = "";
  try {
    const response = await cloudRequest("/api/me/username", {
      method: "PUT",
      body: { username }
    });
    persistAccount({
      ...account,
      username: response.profile.username,
      normalizedName: response.profile.username.toLocaleLowerCase("pt-BR"),
      usernameChangedAt: response.profile.usernameChangedAt
    });
    $("#username-change-dialog").close();
    showToast(t("usernameChangeSuccess"));
  } catch (error) {
    $("#username-change-status").textContent = error.message || t("usernameChangeInvalid");
  } finally {
    button.disabled = false;
  }
}

async function redeemPromoCode(value) {
  const status = $("#promo-code-status");
  if (!account || !promoCodeData) {
    status.textContent = t("promoCodeInvalid");
    return;
  }
  const normalizedCode = value.trim().toUpperCase();
  const promo = promoCodeData.codes.find((entry) => entry.code.toUpperCase() === normalizedCode);
  const now = Date.now();
  if (!promo) {
    try {
      if (!API_BASE_URL) throw new Error(t("cloudApiUnavailable"));
      const response = await fetch(`${API_BASE_URL}/api/master/verify-code`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: normalizedCode })
      });
      const result = await response.json();
      if (response.ok && result.valid === true) {
        sessionStorage.setItem("neonVoid.masterCode", normalizedCode);
        $("#promo-code-form").reset();
        openGameSite("SITES/master.html");
        return;
      }
      if (response.status !== 401 && response.status !== 503) {
        throw new Error(result.error || t("cloudApiUnavailable"));
      }
    } catch (error) {
      status.textContent = error.message || t("cloudApiUnavailable");
      return;
    }
    try {
      const response = await cloudRequest("/api/adm/activate", {
        method: "POST",
        body: { code: normalizedCode }
      });
      if (response.profile?.admEnabled !== true) throw new Error(t("cloudApiUnavailable"));
      const activatedAccount = normalizeCloudAccount(
        response,
        account.email || "",
        account.passwordSalt,
        account.passwordHash
      );
      updateAccount(activatedAccount);
      await startAdminSession(activatedAccount.cloudUid);
      status.textContent = t("admActivationSuccess");
      $("#promo-code-form").reset();
      return;
    } catch (error) {
      if (!cloudSession?.uid) {
        status.textContent = t("admRequiresCloud");
      } else if (error.status === 409) {
        status.textContent = t("admAlreadyActive");
      } else if (error.status === 503) {
        status.textContent = t("admActivationUnavailable");
      } else {
        status.textContent = error.status === 401 ? t("promoCodeInvalid") : error.message;
      }
    }
    return;
  }
  if (promo.active !== true ||
    (promo.startsAt && Date.parse(promo.startsAt) > now) ||
    (promo.endsAt && Date.parse(promo.endsAt) <= now)) {
    status.textContent = t("promoCodeInvalid");
    return;
  }
  if (account.redeemedPromoCodes.includes(normalizedCode)) {
    status.textContent = t("promoCodeUsed");
    return;
  }
  try {
    const unlocksDebug = promo.unlockFeatures?.includes("debug") === true;
    const unlocksRanked = promo.unlockFeatures?.includes("ranked") === true;
    const rewards = promo.rewards.map((reward) => makeInboxReward({
      ...reward,
      source: "promo-code",
      promoCode: normalizedCode,
      promoTitle: promo.title
    }));
    persistAccount({
      ...account,
      debugEnabled: account.debugEnabled || unlocksDebug,
      rankedModeUnlocked: account.rankedModeUnlocked || unlocksRanked,
      redeemedPromoCodes: [...account.redeemedPromoCodes, normalizedCode],
      inbox: {
        ...account.inbox,
        rewards: trimInboxRewards([...account.inbox.rewards, ...rewards])
      }
    });
    status.textContent = unlocksRanked
      ? t("rankedCodeSuccess")
      : unlocksDebug ? t("debugCodeSuccess") : t("promoCodeSuccess");
    $("#promo-code-form").reset();
    activeInboxTab = "rewards";
    renderInbox();
  } catch (error) {
    status.textContent = error.message;
  }
}

function renderAccuracyScreen() {
  if (!account) return;
  const cooldown = Math.max(0, account.accuracyGame.nextAvailableAt - Date.now());
  $("#accuracy-cooldown").textContent = cooldown > 0
    ? t("accuracyCooldown").replace("{time}", formatDuration(cooldown))
    : t("accuracyReady");
  $("#start-accuracy-game").disabled = cooldown > 0 || accuracyAttemptActive;
}

function animateAccuracyTarget(timestamp) {
  if (!accuracyAttemptActive) return;
  const arena = $("#accuracy-arena");
  const elapsed = (timestamp - accuracyAttemptStartedAt) / 1000;
  const normalizedX = 0.5 + Math.sin(elapsed * 2.4 + Math.PI / 2) * 0.44;
  $("#accuracy-target").style.left = `${arena.clientWidth * normalizedX}px`;
  accuracyAnimationId = requestAnimationFrame(animateAccuracyTarget);
}

async function finishAccuracyAttempt(hit, timedOut = false) {
  if (!accuracyAttemptActive) return;
  accuracyAttemptActive = false;
  cancelAnimationFrame(accuracyAnimationId);
  clearTimeout(accuracyAttemptTimer);
  $("#accuracy-hit-area").disabled = true;
  try {
    const nextAvailableAt = Date.now() + ACCURACY_COOLDOWN_MS;
    if (account.cloudUid) {
      const response = await cloudRequest("/api/neon-bank/accuracy-reward", {
        method: "POST",
        body: { hit }
      });
      persistAccount({ ...account, ...response.state });
    } else {
      const updatedMoneyVoid = hit ? account.moneyVoid + ACCURACY_REWARD_MONEY_VOID : account.moneyVoid;
      if (!Number.isSafeInteger(updatedMoneyVoid)) throw new Error(t("rewardBalanceError"));
      persistAccount({
        ...account,
        moneyVoid: updatedMoneyVoid,
        accuracyGame: { nextAvailableAt }
      });
    }
    if (hit) {
      $("#accuracy-result").textContent = t("accuracyHit");
    } else {
      $("#accuracy-result").textContent = t(timedOut ? "accuracyMissed" : "accuracyMiss");
    }
  } catch (error) {
    $("#accuracy-result").textContent = error.message;
  }
  renderAccuracyScreen();
}

async function startAccuracyAttempt() {
  if (!account || accuracyAttemptActive) return;
  if (account.accuracyGame.nextAvailableAt > Date.now()) {
    renderAccuracyScreen();
    return;
  }
  $("#start-accuracy-game").disabled = true;
  try {
    if (account.cloudUid) {
      const response = await cloudRequest("/api/neon-bank/accuracy-start", {
        method: "POST",
        body: {}
      });
      persistAccount({ ...account, ...response.state });
    } else {
      persistAccount({
        ...account,
        accuracyGame: { nextAvailableAt: Date.now() + ACCURACY_COOLDOWN_MS }
      });
    }
    accuracyAttemptActive = true;
    accuracyAttemptStartedAt = performance.now();
    $("#accuracy-result").textContent = t("accuracyActive");
    $("#accuracy-hit-area").disabled = false;
    $("#start-accuracy-game").disabled = true;
    accuracyAnimationId = requestAnimationFrame(animateAccuracyTarget);
    accuracyAttemptTimer = setTimeout(() => finishAccuracyAttempt(false, true), ACCURACY_ATTEMPT_MS);
    renderAccuracyScreen();
  } catch (error) {
    $("#accuracy-result").textContent = error.message;
    renderAccuracyScreen();
  }
}

function attemptAccuracyHit(event) {
  if (!accuracyAttemptActive) return;
  const arena = $("#accuracy-arena");
  const targetX = Number.parseFloat($("#accuracy-target").style.left);
  const hit = Math.abs(targetX - arena.clientWidth / 2) <= 23;
  event.preventDefault();
  finishAccuracyAttempt(hit);
}

function renderOfferCountdown() {
  if (!account?.welcomeOffer.available) return;
  const remaining = Math.max(0, account.welcomeOffer.expiresAt - Date.now());
  $("#offer-countdown").textContent = `${t("offerExpires")} ${formatDuration(remaining)}`;
  if (remaining === 0) {
    account.welcomeOffer.available = false;
    try {
      persistAccount(account);
    } catch (error) {
      showToast(error.message);
    }
    renderStore();
  }
}

function openPurchaseDialog() {
  if (!account?.welcomeOffer.available) return;
  const pack = storeData.welcomePackage;
  const afterPurchase = coins - pack.priceCoins;
  $("#purchase-title").textContent = localizedText(pack.title);
  $("#purchase-balance").textContent = coins.toLocaleString(language);
  $("#purchase-cost").textContent = pack.priceCoins.toLocaleString(language);
  $("#purchase-after").textContent = afterPurchase.toLocaleString(language);
  $("#purchase-error").textContent = coins < pack.priceCoins ? t("insufficientCoins") : "";
  $("#confirm-purchase").disabled = coins < pack.priceCoins;
  $("#purchase-dialog").showModal();
}

function spendBalanceFor(currency) {
  if (currency === "frostTokens") return account?.frostTokenRace?.tokens;
  if (currency === "clanCoins") return clanData.ownClan?.guildBalance;
  if (currency === "clanVault") return clanData.ownClan?.guildCoins;
  if (currency.startsWith("clanCards:")) {
    return clanData.ownClan?.cards?.[currency.slice("clanCards:".length)];
  }
  return account?.[currency];
}

function spendCurrencyLabel(currency) {
  if (currency === "skillCards") return t("skillCards");
  if (currency === "frostTokens") return t("frostTokenBalance");
  if (currency === "clanCoins" || currency === "clanVault") return t("clanGuildCoinLabel");
  if (currency.startsWith("clanCards:")) {
    const type = currency.slice("clanCards:".length);
    const nameKey = `clanUpgrade${type[0].toUpperCase()}${type.slice(1)}`;
    return `${t(nameKey)} · ${t("clanCardQuantity")}`;
  }
  return t(currency);
}

function openSpendConfirmation({ title, description, currency, amount, secondary, onConfirm }) {
  const spendBalance = spendBalanceFor;
  if (!account || !Number.isSafeInteger(spendBalance(currency)) ||
    (secondary && !Number.isSafeInteger(spendBalance(secondary.currency))) ||
    !Number.isSafeInteger(amount) ||
    amount <= 0 || typeof onConfirm !== "function") return;
  pendingSpendConfirmation = { currency, amount, secondary, onConfirm };
  $("#spend-confirmation-title").textContent = title;
  $("#spend-confirmation-copy").textContent = description;
  $("#spend-confirmation-error").textContent = "";
  const updateBreakdown = (prefix, key, cost) => {
    const balance = spendBalance(key);
    $(`#${prefix}-balance-label`).textContent = spendCurrencyLabel(key);
    const unlimited = (account.admEnabled || account.adminMode) &&
      !["skillCards", "frostTokens", "clanCoins", "clanVault"].includes(key) &&
      !key.startsWith("clanCards:");
    $(`#${prefix}-balance`).textContent = unlimited ? "∞" : balance.toLocaleString(language);
    $(`#${prefix}-cost`).textContent = `${cost.toLocaleString(language)} ${spendCurrencyLabel(key)}`;
    const remaining = unlimited
      ? "∞"
      : Math.max(0, balance - cost);
    $(`#${prefix}-after`).textContent =
      `${typeof remaining === "string" ? remaining : remaining.toLocaleString(language)} ${spendCurrencyLabel(key)}`;
  };
  updateBreakdown("spend", currency, amount);
  const secondaryBreakdown = $("#spend-secondary-breakdown");
  secondaryBreakdown.hidden = !secondary;
  if (secondary) updateBreakdown("spend-secondary", secondary.currency, secondary.amount);
  $("#confirm-spend").disabled = spendBalance(currency) < amount ||
    Boolean(secondary && spendBalance(secondary.currency) < secondary.amount);
  $("#cancel-spend").disabled = false;
  spendConfirmationInProgress = false;
  $("#spend-confirmation-dialog").showModal();
}

async function confirmSpend() {
  const pending = pendingSpendConfirmation;
  if (!pending || !account || spendConfirmationInProgress) return;
  const spendBalance = spendBalanceFor;
  if (spendBalance(pending.currency) < pending.amount ||
    (pending.secondary && spendBalance(pending.secondary.currency) < pending.secondary.amount)) {
    $("#spend-confirmation-error").textContent = t("spendInsufficient");
    $("#confirm-spend").disabled = true;
    return;
  }
  spendConfirmationInProgress = true;
  $("#confirm-spend").disabled = true;
  $("#cancel-spend").disabled = true;
  try {
    if (await pending.onConfirm() === false) return;
    $("#spend-confirmation-dialog").close();
  } catch (error) {
    $("#spend-confirmation-error").textContent = error.message;
  } finally {
    spendConfirmationInProgress = false;
    if ($("#spend-confirmation-dialog").open) {
      $("#cancel-spend").disabled = false;
      $("#confirm-spend").disabled = false;
    }
  }
}

const faqEntries = {
  "pt-BR": [
    ["O que é o Neon Void?", "É um protótipo de jogo de tiro espacial. Você move a nave com mouse ou toque, atira automaticamente e ganha 10 Neon-moedas a cada 100 pontos ao encerrar uma partida."],
    ["A loja cobra dinheiro real?", "Não. Não há checkout, cartão, Pix ou cobrança em dinheiro real. O Pacote Inicial e Luck Drops usam Neon-moedas; diamantes usam Money-Void, uma moeda virtual. Nenhuma moeda tem valor monetário."],
    ["Como funcionam Luck Drops e diamantes?", "A Luck Drop comum custa 1.000 Neon-moedas e pode entregar o Conjunto Luz Azul (1,4%), moedas ou cargas de habilidades iniciais; ela não inclui skins de eventos, Passe ou loja de diamantes. As Estrelas é uma caixa separada na aba Loot Boxes, com conjuntos planetários, diamantes, moedas e cargas. Os pacotes de diamantes usam Money-Void, uma moeda virtual; não há compras com dinheiro real."],
    ["Como funciona o Banco Neon?", "O Banco Neon usa a mesma conta do jogo. Trabalhe em pelo menos 25 dias no mês para receber até 850 Money-Void; erros reduzem o salário. A Loja Neon usa apenas moeda virtual e não processa pagamentos reais."],
    ["Como funciona o evento de Natal?", "O Natal Neon fica visível sete dias antes de começar, de 1 a 25 de dezembro. As quatro fases usam metas cumulativas salvas entre partidas; inimigos de neve valem pontos e o chefe sem ataques concede 5.000 pontos ao ser derrotado."],
    ["Para que serve a caixa de entrada?", "A caixa mantém mensagens e recompensas resgatáveis por códigos promocionais. Luck Drops e o minigame creditam seus prêmios diretamente na conta. Códigos promocionais são públicos e não servem como controle de acesso."],
    ["As skins compradas expiram junto com a oferta?", "Não. Os 45 dias limitam apenas o prazo para comprar o pacote. As skins compradas permanecem na conta."],
    ["Onde ficam meus dados da conta?", "Contas novas e contas migradas usam Firebase Authentication e Firestore por meio do Worker. Uma cópia local permite jogar neste aparelho; configurações gerais permanecem no navegador. Contas antigas só são sincronizadas depois da migração. Quem tem acesso ao navegador pode alterar os dados locais, e recordes não têm validação antitrapaça autoritativa."],
    ["As contas são compartilhadas entre dispositivos?", "Sim, depois de criar uma conta Firebase ou migrar uma conta antiga. Entre com o mesmo e-mail e senha para acessar seu progresso em outro dispositivo."],
    ["Como transfiro minha conta para outro aparelho?", "Entre com o mesmo e-mail e senha Firebase no outro aparelho para carregar o progresso sincronizado. Também é possível exportar um JSON criptografado em Configurações como backup local."],
    ["O que as melhorias fazem?", "Na tela Evolução, dano aumenta o dano por tiro, vida da nave aumenta as vidas iniciais e vida do escudo aumenta quantos acertos o power-up de escudo absorve. Cada melhoria vai até o nível 10; o primeiro nível custa 100 moedas e os seguintes têm preços aleatórios."],
    ["Quando aparece o chefe?", "Um chefe hexagonal aparece após 60 segundos de partida e o próximo só aparece 60 segundos depois que o anterior for derrotado. Ele atira contra a nave e é protegido por três quadrados com 10 de vida. Durante a chegada os tiros da nave pausam; depois, elimine os protetores para poder atingir o chefe, que tem 150 de vida."],
    ["O ranking é nacional ou estadual?", "O ranking compartilhado permite filtrar a lista global ou por estado. A participação é opcional; nome, recorde, emblemas e a região escolhida podem ficar visíveis. Pontuações vêm do cliente e não são verificadas contra trapaça."],
    ["Posso excluir meus dados?", "Sim. Em Configurações, escolha “Excluir conta e dados” e confirme com sua senha. A conta Firebase e o perfil público, dados sincronizados, cópia local e progresso de missões serão removidos. Configurações gerais permanecem."],
    ["Posso recuperar minha senha?", "A autenticação usa Firebase com e-mail. A redefinição pode ser feita pelas ferramentas do Firebase; o jogo ainda não tem um fluxo próprio de redefinição."],
    ["O jogo é multiplayer?", "Não. As partidas são individuais, mas jogadores podem participar do ranking compartilhado."]
  ],
  en: [
    ["What is Neon Void?", "It is a space shooter prototype. Move with mouse or touch, fire automatically, and earn 10 Neon Coins for every 100 points when a run ends."],
    ["Does the store charge real money?", "No. There is no checkout, card, instant payment, or real-money charge. The Starter Pack and Luck Drops use Neon Coins; diamonds use Money-Void, a virtual currency. Neither currency has monetary value."],
    ["How do Luck Drops and diamonds work?", "The regular Luck Drop costs 1,000 Neon Coins and can grant the Blue Light Set (1.4%), coins, or starting ability charges; it has no event, Pass, or diamond-store skins. The Stars is a separate box in the Loot Boxes tab with planet sets, diamonds, coins, and charges. Diamond packs use Money-Void, a virtual currency; no real-money purchases are available."],
    ["How does Neon Bank work?", "Neon Bank uses the same game account. Work at least 25 days in a month to receive up to 850 Money-Void; mistakes reduce the salary. Neon Store uses virtual currency only and never processes real payments."],
    ["How does the Christmas event work?", "Neon Christmas appears seven days before it starts and runs from December 1 to 25. Its four phases use cumulative goals saved between runs; snow enemies award points and the non-attacking boss grants 5,000 points when defeated."],
    ["What is the inbox for?", "It stores messages and rewards claimable from promo codes. Luck Drops and the minigame credit prizes directly to your account. Promo codes are public and are not an access-control mechanism."],
    ["Do purchased skins expire with the offer?", "No. The 45-day limit only applies to buying the pack. Purchased skins remain in your account."],
    ["Where is my account data stored?", "New and migrated accounts use Firebase Authentication and Firestore through the Worker. A local copy lets you play on this device; general settings stay in the browser. Legacy accounts sync only after migration. Local data can be changed by anyone with browser access, and high scores are not authoritatively validated against cheating."],
    ["Are accounts shared between devices?", "Yes, after creating a Firebase account or migrating a legacy account. Sign in with the same email and password to access your progress on another device."],
    ["How do I transfer my account to another device?", "Sign in with the same Firebase email and password on the other device to load synced progress. You can also export an encrypted JSON file in Settings as a local backup."],
    ["What do upgrades do?", "On the Upgrades screen, damage increases damage per shot, ship health increases starting lives, and shield capacity increases the hits absorbed by a shield power-up. Each upgrade goes up to level 10; the first level costs 100 coins and later prices are random."],
    ["When does the boss appear?", "A hexagonal boss appears after 60 seconds of a run, and the next one appears 60 seconds after the previous boss is defeated. It fires at the ship and is protected by three 10-health squares. The ship pauses firing while the boss arrives; then defeat the guardians to damage the boss, which has 150 health."],
    ["Is the leaderboard national or state-wide?", "The shared leaderboard can show the global list or filter by state. Participation is optional; the chosen name, score, badges, and region may be visible. Scores come from the client and are not verified against cheating."],
    ["Can I delete my data?", "Yes. In Settings, choose “Delete account and data” and confirm with your password. Your Firebase account and public profile, synced data, local copy, and mission progress will be removed. General settings remain."],
    ["Can I recover my password?", "Authentication uses Firebase email accounts. Password resets are available through Firebase; the game does not yet include its own reset flow."],
    ["Is this multiplayer?", "No. Runs are individual, but players can join the shared leaderboard."]
  ]
};

function openFaq() {
  $("#faq-content").replaceChildren(...faqEntries[language].flatMap(([question, answer]) => {
    const heading = document.createElement("h3");
    heading.textContent = question;
    const paragraph = document.createElement("p");
    paragraph.textContent = answer;
    return [heading, paragraph];
  }));
  $("#faq-dialog").showModal();
}

function currentSet() {
  return missionData.missionSets[missionState.cycle % missionData.missionSets.length];
}

function validateMissionData(data) {
  if (!data || !Array.isArray(data.missionSets) || data.missionSets.length === 0) {
    throw new Error("Os dados das missões estão incompletos.");
  }
  const ids = new Set();
  for (const set of data.missionSets) {
    if (!set.id || !Array.isArray(set.missions) || set.missions.length === 0) {
      throw new Error("Cada conjunto de missões precisa de um ID e ao menos uma missão.");
    }
    for (const mission of set.missions) {
      if (!mission.id || ids.has(mission.id) || !mission.metric || !Number.isFinite(mission.goal) || mission.goal <= 0 ||
        !mission.title?.["pt-BR"] || !mission.title?.en || !mission.description?.["pt-BR"] || !mission.description?.en) {
        throw new Error(`Missão inválida ou ID repetido: ${mission.id || "(sem ID)"}.`);
      }
      ids.add(mission.id);
    }
  }
}

function loadMissionState(legacyProgress = null) {
  const saved = loadStored(missionStorageKey, legacyProgress || {});
  const cycle = Number.isSafeInteger(saved?.cycle) && saved.cycle >= 0 ? saved.cycle : 0;
  const progress = saved?.progress && typeof saved.progress === "object" && !Array.isArray(saved.progress) ? saved.progress : {};
  const expiresAt = Number.isFinite(saved?.expiresAt) && saved.expiresAt > 0 ? saved.expiresAt : null;
  missionState = {
    cycle,
    progress,
    expiresAt: expiresAt || Date.now() + CYCLE_MS,
    rewardGranted: saved?.rewardGranted === true
  };
  if (expiresAt && expiresAt <= Date.now()) resetMissionCycle();
  else if (!expiresAt) saveMissionState();
}

function saveMissionState() {
  if (isDevelopmentVersion()) return;
  saveStored(missionStorageKey, missionState);
  scheduleCloudSync();
}

function missionProgress(mission) {
  return Math.min(mission.goal, Math.max(0, Number(missionState.progress[mission.id]) || 0));
}

function isMissionComplete(mission) {
  return missionProgress(mission) >= mission.goal;
}

function allMissionsComplete() {
  return currentSet().missions.every(isMissionComplete);
}

function maybeStartMissionTimer() {
  if (allMissionsComplete() && !missionState.rewardGranted) {
    missionState.rewardGranted = true;
    try {
      const { account: updatedAccount, item } = addVaultItem(account, "mission-drop");
      persistAccount(updatedAccount);
      if (game.running) pendingMissionVaultNavigation = true;
      else openMissionLuckDrop();
    } catch (error) {
      missionState.rewardGranted = false;
      showToast(error.message);
      return;
    }
    saveMissionState();
    if (settings.missionPopups) showToast(t("missionCompleteToast"));
  }
}

function recordMissionMetric(metric, amount) {
  if (!account || !Number.isFinite(amount) || amount <= 0) return;
  let changed = false;
  for (const mission of currentSet().missions) {
    if (mission.metric !== metric || isMissionComplete(mission)) continue;
    missionState.progress[mission.id] = Math.min(mission.goal, missionProgress(mission) + amount);
    changed = true;
  }
  if (!changed) return;
  maybeStartMissionTimer();
  saveMissionState();
  renderMissions();
}

function stageMissionMetric(metric, amount) {
  for (const mission of currentSet().missions) {
    if (mission.metric !== metric || isMissionComplete(mission) || game.runMissionProgress[mission.id] >= mission.goal) continue;
    game.runMissionProgress[mission.id] = Math.min(
      mission.goal - missionProgress(mission),
      (game.runMissionProgress[mission.id] || 0) + amount
    );
  }
}

function resetMissionCycle() {
  missionState.cycle += 1;
  missionState.progress = {};
  missionState.expiresAt = Date.now() + CYCLE_MS;
  missionState.rewardGranted = false;
  saveMissionState();
  renderMissions();
}

function renderMissions() {
  if (!missionData) return;
  renderDailyScoreChallenge();
  const set = currentSet();
  $("#mission-cycle").textContent = t("missionCycle").replace("{number}", String(missionState.cycle + 1));
  const timer = $("#mission-timer");
  timer.textContent = missionState.expiresAt
    ? `${t("timerUntil")} ${formatDuration(Math.max(0, missionState.expiresAt - Date.now()))}`
    : t("timerComplete");
  $("#mission-list").innerHTML = set.missions.map((mission) => {
    const progress = missionProgress(mission);
    const done = progress >= mission.goal;
    const title = localizedText(mission.title) || mission.id;
    const description = localizedText(mission.description);
    return `<article class="mission-card${done ? " completed" : ""}">
      <div class="mission-card-head"><h3>${escapeHtml(title)}</h3><span class="mission-progress">${done ? t("missionDone") : `${progress} / ${mission.goal}`}</span></div>
      <p>${escapeHtml(description)}</p>
      <progress max="${mission.goal}" value="${progress}" aria-label="${escapeHtml(title)}: ${progress} / ${mission.goal}"></progress>
    </article>`;
  }).join("");
  const missionDropCount = vaultItemCount("mission-drop");
  $("#mission-drop-count").textContent = String(missionDropCount);
  $("#open-mission-drop").disabled = missionDropCount === 0;
}

function renderDailyScoreChallenge(now = Date.now()) {
  const card = $("#daily-score-challenge");
  if (!card || !account) return;
  const challenge = currentDailyScoreChallenge(account.dailyScoreChallenge, now);
  const progress = challenge.score;
  $("#daily-score-progress").textContent =
    `${progress.toLocaleString(language)} / ${DAILY_SCORE_TARGET.toLocaleString(language)}`;
  const progressBar = $("#daily-score-progress-bar");
  progressBar.max = DAILY_SCORE_TARGET;
  progressBar.value = progress;
  progressBar.setAttribute("aria-label", `${progress} / ${DAILY_SCORE_TARGET}`);
  $("#daily-score-reward").textContent = challenge.rewarded
    ? t("dailyScoreComplete")
    : t("dailyScoreReward");
  $("#daily-score-reset").textContent = t("dailyScoreReset");
  card.classList.toggle("completed", challenge.rewarded);
  const pauseChallenge = $("#pause-daily-score-challenge");
  if (pauseChallenge) {
    $("#pause-daily-score-progress").textContent =
      `${progress.toLocaleString(language)} / ${DAILY_SCORE_TARGET.toLocaleString(language)}`;
    $("#pause-daily-score-progress-bar").max = DAILY_SCORE_TARGET;
    $("#pause-daily-score-progress-bar").value = progress;
    $("#pause-daily-score-reward").textContent = challenge.rewarded
      ? t("dailyScoreComplete")
      : t("dailyScoreReward");
    $("#pause-daily-score-reset").textContent = t("dailyScoreReset");
    pauseChallenge.classList.toggle("completed", challenge.rewarded);
  }
}

function validateSkinData(data) {
  if (!data?.rarities || !data.categories) throw new Error("O catálogo de skins está incompleto.");
  const ids = new Set();
  const validArtworkShapes = ["none", "circle", "ellipse", "square", "polygon", "star", "hexagon"];
  const validPopstarColors = (colors) => colors &&
    ["primary", "secondary", "core", "glow"].every((key) =>
      typeof colors[key] === "string" && /^#[0-9a-f]{6}$/i.test(colors[key]));
  const validPopstarPoints = (points, minimum = 3) => Array.isArray(points) && points.length >= minimum &&
    points.every((point) => Array.isArray(point) && point.length === 2 &&
      point.every((coordinate) => Number.isFinite(coordinate)));
  const validatePopstarSkin = (category, skin) => {
    if (skin.shape === "popstar-ship") {
      return category === "ship" && validPopstarColors(skin.popstar?.colors) &&
        Number.isFinite(skin.popstar.fillOpacity) && skin.popstar.fillOpacity >= 0 &&
        skin.popstar.fillOpacity <= 1 && Number.isFinite(skin.popstar.strokeWidth) &&
        skin.popstar.strokeWidth > 0 && validPopstarPoints(skin.popstar.vertices) &&
        validPopstarPoints(skin.popstar.innerAccent) &&
        validPopstarPoints(skin.popstar.thrusterSockets, 1);
    }
    if (skin.shape === "popstar-shield") {
      const design = skin.popstar;
      return category === "shield" && validPopstarColors(design?.colors) &&
        ["scalloped_heart_halo", "equalizer_octagon", "harmonic_pulse_circle"].includes(design.shape) &&
        Number.isFinite(design.radiusMultiplier) && design.radiusMultiplier > 0 &&
        Number.isSafeInteger(design.ringCount) && design.ringCount > 0 &&
        Number.isFinite(design.pulseSpeed) && Number.isFinite(design.rotationSpeed) &&
        typeof design.orbitals?.type === "string" && Number.isSafeInteger(design.orbitals.count) &&
        design.orbitals.count > 0 && Number.isFinite(design.orbitals.size) && design.orbitals.size > 0;
    }
    if (skin.shape === "popstar-projectile") {
      const design = skin.popstar;
      return category === "shot" && validPopstarColors(design?.colors) &&
        ["four_point_star", "prism_diamond", "music_beat_orb"].includes(design.headShape) &&
        Number.isFinite(design.headRadius) && design.headRadius > 0 &&
        Number.isFinite(design.trailLength) && design.trailLength > 0 &&
        Number.isFinite(design.trailWidth) && design.trailWidth > 0 &&
        Number.isFinite(design.waveAmplitude) && Number.isFinite(design.waveFrequency) &&
        design.spawnParticles?.enabled === true &&
        Number.isFinite(design.spawnParticles.rate) && design.spawnParticles.rate > 0 &&
        Array.isArray(design.spawnParticles.colors) && design.spawnParticles.colors.length > 0 &&
        design.spawnParticles.colors.every((color) => /^#[0-9a-f]{6}$/i.test(color));
    }
    return !skin.shape.startsWith("popstar-");
  };
  const validateArtwork = (artwork) => {
    if (!artwork || typeof artwork !== "object" || Array.isArray(artwork)) return false;
    if (Array.isArray(artwork.stages)) return artwork.stages.length === 3 && artwork.stages.every(validateArtwork);
    if (!validArtworkShapes.includes(artwork.shape)) return false;
    if (artwork.mode !== undefined &&
      (artwork.mode !== "full-galaxy" || !artwork.galaxy)) return false;
    if (artwork.galaxy !== undefined) {
      const galaxy = artwork.galaxy;
      if (galaxy?.schema !== "astro-galaxy-viewer/v2" ||
        galaxy.objectType !== "barred-spiral-galaxy" ||
        !Number.isSafeInteger(galaxy.metadata?.seed) ||
        typeof galaxy.galacticCore?.visible !== "boolean" ||
        !Number.isFinite(galaxy.galacticCore?.barAngleDegrees) ||
        !Array.isArray(galaxy.spiralArms?.arms) || !galaxy.spiralArms.arms.length ||
        galaxy.spiralArms.arms.some((arm) => !Number.isFinite(arm.startAngleDeg) ||
          !Number.isFinite(arm.lengthTurns) || !Number.isFinite(arm.width) ||
          !Number.isFinite(arm.strength)) ||
        !Number.isInteger(galaxy.starfield?.count) ||
        !Array.isArray(galaxy.starfield?.colorTemperatures) ||
        !galaxy.starfield.colorTemperatures.length) return false;
    }
    for (const field of ["layers", "backLayers"]) {
      if (artwork[field] !== undefined &&
        (!Array.isArray(artwork[field]) || !artwork[field].every(validateArtwork))) return false;
    }
    if (artwork.points !== undefined &&
      (!Array.isArray(artwork.points) || artwork.points.length < 3 ||
        artwork.points.some((point) => !Array.isArray(point) || point.length !== 2 ||
          point.some((coordinate) => !Number.isFinite(coordinate))))) return false;
    return ["size", "radius", "radiusX", "radiusY", "offsetX", "offsetY", "rotation",
      "strokeWidth", "glowBlur", "rotateSpeed", "spikes", "startAngle", "endAngle"]
      .every((field) => artwork[field] === undefined || Number.isFinite(artwork[field]));
  };
  for (const category of skinCategories) {
    if (!Array.isArray(data.categories[category]) || !data.categories[category].length) {
      throw new Error(`A categoria de skins "${category}" está vazia.`);
    }
    for (const skin of data.categories[category]) {
      const validShapes = {
        ship: ["triangle", "triangle-wide", "diamond", "void-neon", "christmas-ornament", "white-neon", "christmas-tree", "star", "fire-orb", "betelgeuse-orb", "ice-crystal", "frost-crystal", "void-orb", "explosive-orb", "christmas-diamond", "new-year-orb", "planet-orb", "earth-orb", "sun-orb", "moon-pair", "brown-dwarf", "saturn-orb", "uranus-orb", "neptune-orb", "popstar-ship"],
        shield: ["circle", "double-circle", "hexagon", "petal-ring", "leaf-wreath", "gold-pulse", "christmas-lights", "star-points", "eclipse", "frost-ring", "new-era-ring", "moon-orbit", "moon-pair", "solar-crown", "satellite-ring", "planet-rings", "planet-glow", "popstar-shield"],
        shot: ["line", "line-thin", "line-wide", "double-line", "star", "candy-cane", "leaf-cluster", "led", "frost-shard", "fireworks", "radio-wave", "solar-jets", "stone", "ice-stones", "diamond-shot", "asteroid", "popstar-projectile"]
      };
      if (!skin.id || ids.has(skin.id) || !data.rarities[skin.rarity] || !skin.color ||
        !validShapes[category].includes(skin.shape) || !skin.name?.["pt-BR"] || !skin.name?.en ||
        !skin.description?.["pt-BR"] || !skin.description?.en ||
        !validatePopstarSkin(category, skin) ||
        (skin.artwork !== undefined && !validateArtwork(skin.artwork)) ||
        (skin.livesBonus !== undefined && (!Number.isSafeInteger(skin.livesBonus) || skin.livesBonus < 0)) ||
        (skin.damageMultiplier !== undefined &&
          (!Number.isFinite(skin.damageMultiplier) || skin.damageMultiplier <= 0 || skin.damageMultiplier > 1)) ||
        (skin.availableFrom !== undefined && !Number.isFinite(Date.parse(skin.availableFrom)))) {
        throw new Error(`Skin inválida ou ID repetido: ${skin.id || "(sem ID)"}.`);
      }
      ids.add(skin.id);
    }
  }
  if (data.events !== undefined && !Array.isArray(data.events)) throw new Error("A lista de eventos de skins deve ser um array.");
  const eventIds = new Set();
  for (const event of data.events || []) {
    const skin = event.skin;
    const validShapes = {
      ship: ["triangle", "triangle-wide", "diamond", "void-neon"],
      shield: ["circle", "double-circle", "hexagon"],
      shot: ["line", "line-thin", "line-wide", "double-line"]
    };
    if (!event.id || eventIds.has(event.id) || !skinCategories.includes(event.category) ||
      !Number.isFinite(event.endsAt) || !event.title?.["pt-BR"] || !event.title?.en ||
      !event.description?.["pt-BR"] || !event.description?.en ||
      !skin || !skin.id || !data.rarities[skin.rarity] || !skin.color ||
      !validShapes[event.category].includes(skin.shape) || !skin.name?.["pt-BR"] || !skin.name?.en ||
      !skin.description?.["pt-BR"] || !skin.description?.en) {
      throw new Error(`Evento de skin inválido: ${event.id || "(sem ID)"}.`);
    }
    eventIds.add(event.id);
  }
}

function validateBattlePassData(data) {
  const rarityOrder = ["common", "uncommon", "rare", "epic", "legendary"];
  const isSolarPass = data?.seasonId === "solar-system-2027";
  if (!data || !Number.isSafeInteger(data.priceDiamonds) || data.priceDiamonds !== 450 ||
    !Number.isFinite(Date.parse(data.visibleFrom)) ||
    !data.seasonName?.["pt-BR"] || !data.seasonName?.en ||
    (data.endsAt !== undefined &&
      (!Number.isFinite(Date.parse(data.endsAt)) || Date.parse(data.endsAt) <= Date.parse(data.visibleFrom))) ||
    data.tokenIntervalSeconds !== 15 || !Array.isArray(data.levelRequirements) ||
    data.levelRequirements.length !== 40 || data.levelRequirements.some((count, index) =>
      !Number.isSafeInteger(count) || count !== (index < 7 ? 5 : index < 16 ? 10 : index < 26 ? 20 : 25)) ||
    !Array.isArray(data.levels) || data.levels.length !== 40 ||
    JSON.stringify(data.treeEvolutionCosts) !== JSON.stringify([0, 450, 700]) ||
    !Array.isArray(data.luckDrop?.skinIds) || !data.luckDrop.rarityOdds ||
    data.luckDrop.duplicateCoins !== 500) {
    throw new Error("O catálogo do Passe Neon está incompleto ou inválido.");
  }
  data.visibleFrom = Date.parse(data.visibleFrom);
  if (data.endsAt !== undefined) data.endsAt = Date.parse(data.endsAt);
  const counts = {
    free: { drop: 0, charge: 0, coins: 0, empty: 0, ship: 0, shield: 0, shot: 0 },
    premium: { drop: 0, charge: 0, coins: 0, empty: 0, ship: 0, shield: 0, shot: 0 }
  };
  const signatureSkinIds = new Set(["shot-candy-cane", "shield-christmas-lights", "ship-christmas-tree"]);
  const ids = new Set();
  for (const [index, level] of data.levels.entries()) {
    if (level.level !== index + 1 || !Array.isArray(level.free) || !Array.isArray(level.premium)) {
      throw new Error(`Nível inválido no catálogo do Passe Neon: ${index + 1}.`);
    }
    for (const track of ["free", "premium"]) {
      for (const reward of level[track]) {
        if (reward.type === "skin" || reward.type === "skin-trial") {
          const skin = skinData.categories[reward.category]?.find((entry) => entry.id === reward.skinId);
          if (!skin || (reward.category !== "ship" && reward.category !== "shield" && reward.category !== "shot")) {
            throw new Error(`Skin de recompensa inválida no nível ${level.level} do Passe Neon.`);
          }
          if (reward.type === "skin-trial" &&
            (!BATTLE_PASS_TRIAL_SKIN_IDS.has(reward.skinId) || reward.durationDays !== 14)) {
            throw new Error(`Teste de skin inválido no nível ${level.level} do Passe Neon.`);
          }
          if (index < 30 && reward.type === "skin" && !signatureSkinIds.has(reward.skinId)) {
            counts[track][reward.category] += 1;
          }
        } else if (["drop", "charge", "coins", "empty"].includes(reward.type)) {
          if (index < 30) counts[track][reward.type] += 1;
          if (reward.type === "coins" && (!Number.isSafeInteger(reward.amount) || reward.amount <= 0)) {
            throw new Error(`Quantidade de moedas inválida no nível ${level.level} do Passe Neon.`);
          }
        } else if (reward.type === "starting-charge") {
          if (!STARTING_ABILITIES.some((ability) => ability.id === reward.abilityId) ||
            !Number.isSafeInteger(reward.amount) || reward.amount < 1 || reward.amount > 2) {
            throw new Error(`Carga inicial inválida no nível ${level.level} do Passe Neon.`);
          }
        } else if (reward.type === "profile-frame") {
          const solarFreeFrame = isSolarPass && track === "free" &&
            level.level === 25 && reward.frameId === "sol_e_terra";
          const solarPremiumFrame = track === "premium" &&
            level.level === 35 && reward.frameId === "solar_earth_banner";
          if ((!solarFreeFrame && !solarPremiumFrame) ||
            !profileFrameData?.frames.some((frame) => frame.id === reward.frameId)) {
            throw new Error(`Banner de perfil inválido no nível ${level.level} do Passe Neon.`);
          }
        } else if (reward.type === "name-color") {
          if (track !== "premium" || level.level !== 25 || reward.color !== "gold") {
            throw new Error(`Cor de nome inválida no nível ${level.level} do Passe Neon.`);
          }
        } else {
          throw new Error(`Tipo de recompensa inválido no nível ${level.level} do Passe Neon.`);
        }
      }
    }
  }
  for (const skinId of data.luckDrop.skinIds) {
    if (ids.has(skinId) || !findSkin(skinId)) throw new Error(`Skin repetida ou inexistente nas Luck Drops do passe: ${skinId}.`);
    ids.add(skinId);
  }
  const totalOdds = rarityOrder.reduce((total, rarity) => {
    const odds = data.luckDrop.rarityOdds[rarity];
    if (!Number.isFinite(odds) || odds < 0) throw new Error(`Chance inválida nas Luck Drops do passe: ${rarity}.`);
    return total + odds;
  }, 0);
  if (isSolarPass && (
    data.seasonName?.["pt-BR"] !== "O Sol" ||
    data.levels[9].premium.find((reward) => reward.skinId === "ship-mercury") === undefined ||
    !["ship-earth", "shield-earth-moon", "shot-earth-radio"].every((skinId) =>
      data.levels[24].premium.some((reward) => reward.skinId === skinId)) ||
    !data.levels[24].free.some((reward) =>
      reward.type === "profile-frame" && reward.frameId === "sol_e_terra") ||
    !data.levels[34].premium.some((reward) =>
      reward.type === "profile-frame" && reward.frameId === "solar_earth_banner") ||
    !["ship-sun", "shield-sun-crown", "shot-sun-jets"].every((skinId) =>
      data.levels[39].premium.some((reward) => reward.skinId === skinId)) ||
    JSON.stringify(data.luckDrop.coinRewards) !== JSON.stringify({ common: 200, uncommon: 300 }) ||
    !["ship-red-diamond", "shield-hot-gold", "shot-diffuse"].every((skinId) =>
      data.luckDrop.skinIds.includes(skinId)) ||
    !data.levels[14].free.some((reward) =>
      reward.type === "skin" && reward.category === "shield" && reward.skinId === "shield-mars-moons") ||
    data.levels[38].free.find((reward) => reward.skinId === "shield-satellites") === undefined ||
    data.levels.some((level) => [...level.free, ...level.premium].some((reward) =>
      reward.type === "skin" && findSkin(reward.skinId)?.rarity !== "legendary"))
  )) {
    throw new Error("As recompensas do Passe O Sol estão incompletas ou inválidas.");
  }
  if (!isSolarPass && (Math.abs(totalOdds - 100) > 0.000001 ||
    Object.entries({ drop: 10, charge: 5, coins: 5, empty: 5, ship: 3, shield: 2 })
      .some(([type, count]) => counts.free[type] !== count || counts.premium[type] !== count) ||
    data.levels[0].premium.find((reward) => reward.skinId === "shot-candy-cane") === undefined ||
    data.levels[14].premium.find((reward) => reward.skinId === "shield-christmas-lights") === undefined ||
    data.levels[29].premium.find((reward) => reward.skinId === "ship-christmas-tree") === undefined ||
    data.levels[4].free.find((reward) =>
      reward.type === "skin-trial" && reward.skinId === "shot-candy-cane" && reward.durationDays === 14) === undefined ||
    data.levels[14].free.find((reward) =>
      reward.type === "skin-trial" && reward.skinId === "shield-christmas-lights" && reward.durationDays === 14) === undefined ||
    data.levels[34].free.find((reward) =>
      reward.type === "skin-trial" && reward.skinId === "ship-christmas-tree" && reward.durationDays === 14) === undefined ||
    data.levels[24].premium.find((reward) => reward.type === "name-color" && reward.color === "gold") === undefined ||
    !["free", "premium"].every((track) =>
      data.levels[38][track].some((reward) => reward.type === "coins" && reward.amount === 10000)))) {
    throw new Error("As recompensas das trilhas do Passe Neon não correspondem à configuração esperada.");
  }
  if (!isSolarPass) {
    for (const track of ["free", "premium"]) {
      const coinTotal = data.levels.reduce((sum, level) =>
        sum + level[track].filter((reward) => reward.type === "coins").reduce((total, reward) => total + reward.amount, 0), 0);
      if (coinTotal !== 11500) throw new Error(`A trilha ${track} deve distribuir 11.500 Neon-moedas.`);
    }
  }
}

function validateEventData(data) {
  if (!Array.isArray(data?.events)) throw new Error("A lista de eventos está incompleta.");
  const ids = new Set();
  for (const event of data.events) {
    const startsAt = Date.parse(event.startsAt);
    const endsAt = Date.parse(event.endsAt);
    if (!event.id || ids.has(event.id) ||
      !event.title?.["pt-BR"] || !event.title?.en ||
      !event.description?.["pt-BR"] || !event.description?.en ||
      !Number.isFinite(startsAt) || !Number.isFinite(endsAt) || endsAt <= startsAt ||
      (event.scheduledDaysBefore !== undefined &&
        (!Number.isInteger(event.scheduledDaysBefore) || event.scheduledDaysBefore < 1 || event.scheduledDaysBefore > 30))) {
      throw new Error(`Evento inválido ou ID repetido: ${event.id || "(sem ID)"}.`);
    }
    if (event.cardGalaxy &&
      (event.cardGalaxy.schema !== "astro-galaxy-viewer/v2" ||
        event.cardGalaxy.objectType !== "inclined-spiral-galaxy" ||
        event.cardGalaxy.metadata?.id !== "M31-ANDROMEDA" ||
        !Number.isSafeInteger(event.cardGalaxy.metadata?.seed) ||
        !event.cardGalaxy.galacticCore?.colors ||
        !event.cardGalaxy.spiralArms?.colors ||
        !Array.isArray(event.cardGalaxy.spiralArms.satelliteGalaxies) ||
        !Array.isArray(event.cardGalaxy.starfield?.colorTemperatures) ||
        !Number.isSafeInteger(event.cardGalaxy.starfield.count))) {
      throw new Error(`Configuração de galáxia inválida no evento ${event.id}.`);
    }
    event.startsAt = startsAt;
    event.endsAt = endsAt;
    if (event.gameMode !== undefined &&
      !["standard", "christmas", "frost-tokens", "yeti-arena", "close-call"].includes(event.gameMode)) {
      throw new Error(`Modo de jogo inválido no evento ${event.id}.`);
    }
    if (event.gameMode === "christmas") {
      if (!Number.isSafeInteger(event.bossScoreBonus) || event.bossScoreBonus <= 0 ||
        !Array.isArray(event.phases) || event.phases.length !== 4 ||
        !Array.isArray(event.milestoneRewards)) {
        throw new Error(`Configuração de fases inválida no evento ${event.id}.`);
      }
    } else if (event.gameMode === "standard" &&
      (!Array.isArray(event.phases) || ![3, 4, 5, 6].includes(event.phases.length) ||
        !Array.isArray(event.milestoneRewards) ||
        (!event.milestoneRewards.length && !event.phases.some((phase) => phase.ticketReward)))) {
      throw new Error(`Configuração de fases inválida no evento ${event.id}.`);
    } else if (event.gameMode === "frost-tokens") {
      const shop = event.shop;
      if (event.tokenIntervalSeconds !== 15 || !Array.isArray(shop?.skinOffers) || shop.skinOffers.length !== 3 ||
        shop.skinOffers.some((offer) => !findSkin(offer.skinId) || offer.priceTokens !== 350) ||
        !Array.isArray(shop.coinPacks) || shop.coinPacks.length !== 3 ||
        shop.coinPacks.some((pack) => !Number.isSafeInteger(pack.amount) || pack.amount <= 0 ||
          !Number.isSafeInteger(pack.priceTokens) || pack.priceTokens <= 0) ||
        shop.coinPacks.map(({ amount, priceTokens }) => `${amount}:${priceTokens}`).join(",") !== "1000:20,2000:40,3000:60" ||
        shop.tokenBoost?.multiplier !== 3 || shop.tokenBoost.priceTokens !== 15 ||
        shop.tokenBoost.durationMs !== 24 * 60 * 60 * 1000 || event.phases || event.milestoneRewards) {
        throw new Error(`Configuração da loja de tokens inválida no evento ${event.id}.`);
      }
    } else if (event.gameMode === "yeti-arena") {
      const expectedHordes = [
        { easy: 20, medium: 50, hard: 100 },
        { easy: 30, medium: 75, hard: 150 },
        { easy: 40, medium: 100, hard: 200 }
      ];
      const arena = event.arena;
      const yeti = event.yeti;
      const rewardBadge = badgeData?.badges.find((badge) => badge.id === event.completionReward?.badgeId);
      if (event.id !== YETI_EVENT_ID || event.phases?.length !== 3 ||
        event.milestoneRewards || event.completionReward?.diamonds !== 1000 ||
        rewardBadge?.rarity !== "legendary" ||
        arena?.id !== "arena_11_natal" || arena.patente !== "Natal Neon 🎄" ||
        arena.tema !== "Noite Estrelada Polar" || arena.corBorda !== "#22c55e" ||
        arena.corSecundaria !== "#dc2626" || arena.fundoHex !== "#06130e" ||
        arena.corNave !== "#4ade80" || arena.corInimigo !== "#ef4444" ||
        arena.particula !== "neve" || arena.piscaPisca !== true ||
        arena.escudo?.forma !== "natal" || arena.escudo.asas !== 2 ||
        arena.escudo.gema !== false || arena.som?.nome !== "Sinos de Natal" ||
        arena.som.freqBase !== 659.25 || arena.som.tipoOnda !== "sine" ||
        arena.som.melodiaNatal !== true ||
        yeti?.health !== 400 || yeti.enrageHealthRatio !== 0.5 ||
        yeti.calmAttackIntervalSeconds !== 1.6 || yeti.calmKamikazeIntervalSeconds !== 7 ||
        yeti.enragedLaserIntervalMs !== 300 || yeti.enragedKamikazeIntervalSeconds !== 4 ||
        yeti.enragedKamikazeFuseSeconds !== KAMIKAZE_FUSE_SECONDS ||
        yeti.enragedFuseDecayPerSecond !== 0.05 || yeti.minimumKamikazeFuseSeconds !== 0.45 ||
        event.phases.some((phase, index) => phase.number !== index + 1 ||
          !phase.hordes || Object.keys(phase.hordes).length !== 3 ||
          Object.entries(expectedHordes[index]).some(([difficulty, count]) =>
            phase.hordes[difficulty] !== count) ||
          phase.kamikazesPerCalmVolley !== index + 1 ||
          phase.kamikazesPerEnragedVolley !== index + 3)) {
        throw new Error(`Configuração do evento do Yeti inválida: ${event.id}.`);
      }
    } else if (event.gameMode === "close-call") {
      const mode = event.closeCall;
      const rewardBadge = badgeData?.badges.find((badge) => badge.id === event.completionReward?.badgeId);
      if (event.id !== CLOSE_CALL_EVENT_ID || event.phases?.length !== 11 ||
        event.milestoneRewards || mode?.baseSegmentSeconds !== 60 ||
        mode.segmentSecondsPerPhase !== 6 || mode.maximumSegmentSeconds !== 120 ||
        mode.choiceSeconds !== 15 || mode.maximumEnemySpeed !== MAX_ENEMY_SPEED ||
        mode.aggroDistancePx !== CLOSE_CALL_AGGRO_DISTANCE ||
        mode.shieldHitPoints !== CLOSE_CALL_SHIELD_HP ||
        mode.spawnIntervalSeconds !== 0.35 ||
        mode.retryCooldownMs !== CLOSE_CALL_RETRY_COOLDOWN_MS ||
        mode.retryCostDiamonds !== CLOSE_CALL_RETRY_COST_DIAMONDS ||
        mode.restorePowerUpCostDiamonds !== CLOSE_CALL_RESTORE_COST_DIAMONDS ||
        JSON.stringify(mode.powerUps) !== JSON.stringify(CLOSE_CALL_POWER_UPS) ||
        event.completionReward?.badgeId !== "last-warrior" ||
        rewardBadge?.rarity !== "legendary" || !rewardBadge.secret ||
        event.phases.some((phase, index) => phase.number !== index + 1 ||
          phase.segmentSeconds !== Math.min(120, 60 + index * 6))) {
        throw new Error(`Configuração do evento Por Um Triz inválida: ${event.id}.`);
      }
    }
    if (["christmas", "standard"].includes(event.gameMode)) {
      const rewardIds = new Set();
      for (const reward of event.milestoneRewards) {
        const skinExists = reward.skinId
          ? skinCategories.some((category) =>
            skinData.categories[category].some((skin) => skin.id === reward.skinId))
          : Boolean(reward.badgeId && badgeData?.badges.some((badge) => badge.id === reward.badgeId));
        const rewardId = `${reward.atScore}:${reward.skinId || reward.badgeId}`;
        if (!Number.isSafeInteger(reward.atScore) || reward.atScore <= 0 ||
          rewardIds.has(rewardId) || !skinExists) {
          throw new Error(`Recompensa de marco inválida no evento ${event.id}.`);
        }
        rewardIds.add(rewardId);
      }
      let previousTarget = 0;
      event.phases.forEach((phase, index) => {
        const phaseStartsAt = Date.parse(phase.startsAt);
        const phaseEndsAt = Date.parse(phase.endsAt);
        if (phase.number !== index + 1 ||
          !Number.isFinite(phaseStartsAt) || !Number.isFinite(phaseEndsAt) ||
          phaseStartsAt < startsAt || phaseEndsAt > endsAt || phaseEndsAt < phaseStartsAt ||
          !Array.isArray(phase.scoreTargets) || !phase.scoreTargets.length ||
          phase.scoreTargets.some((target) => {
            if (!Number.isSafeInteger(target) || target <= previousTarget) return true;
            previousTarget = target;
            return false;
          })) {
          throw new Error(`Fase inválida no evento ${event.id}.`);
        }
        phase.startsAt = phaseStartsAt;
        phase.endsAt = phaseEndsAt;
      });
      if (event.gameMode === "standard" && event.phases.length === 3 &&
        event.milestoneRewards.some((reward) =>
          reward.atScore !== event.phases.at(-1).scoreTargets.at(-1))) {
        throw new Error(`As recompensas do evento ${event.id} devem ser liberadas na meta final.`);
      }
        if (event.phases.some((phase) =>
          phase.ticketReward !== undefined &&
          (!Number.isSafeInteger(phase.ticketReward) || phase.ticketReward <= 0 ||
            !Number.isSafeInteger(phase.scoreTargets?.at(-1))))) {
          throw new Error(`Recompensa de tickets inválida no evento ${event.id}.`);
        }
        if (event.phases.some((phase) => phase.ticketReward !== undefined) &&
          (event.id !== SCORE_EVENT_ID || event.phases.length !== 5 ||
            event.phases.some((phase, index) =>
              phase.ticketReward !== [2, 2, 4, 4, 12][index] ||
              phase.scoreTargets.at(-1) !== [100000, 250000, 425000, 625000, 850000][index]) ||
            event.milestoneRewards.length)) {
          throw new Error(`Configuração de recompensas do evento de pontuação inválida: ${event.id}.`);
        }
    }
    ids.add(event.id);
  }
}

function validateBadgeData(data) {
  if (!Array.isArray(data?.badges) || data.badges.length !== 25) {
    throw new Error("O catálogo deve conter os vinte e cinco emblemas configurados.");
  }
  const ids = new Set();
  for (const badge of data.badges) {
    if (!badge.id || ids.has(badge.id) || !skinData.rarities[badge.rarity] ||
      typeof badge.symbol !== "string" || !badge.symbol ||
      !badge.name?.["pt-BR"] || !badge.name?.en ||
      !badge.description?.["pt-BR"] || !badge.description?.en) {
      throw new Error(`Emblema inválido ou ID repetido: ${badge.id || "(sem ID)"}.`);
    }
    ids.add(badge.id);
  }
}

function validatePromoCodeData(data, skinCatalog) {
  if (!Array.isArray(data?.codes)) throw new Error("A lista de códigos promocionais está incompleta.");
  const codes = new Set();
  for (const promo of data.codes) {
    const code = typeof promo.code === "string" ? promo.code.trim().toUpperCase() : "";
    const startsAt = promo.startsAt ? Date.parse(promo.startsAt) : 0;
    const endsAt = promo.endsAt ? Date.parse(promo.endsAt) : Infinity;
    if (!/^[A-Z0-9_-]{3,40}$/.test(code) || codes.has(code) ||
      typeof promo.active !== "boolean" ||
      !promo.title?.["pt-BR"] || !promo.title?.en ||
      !Array.isArray(promo.rewards) ||
      (!promo.rewards.length &&
        (!Array.isArray(promo.unlockFeatures) || !promo.unlockFeatures.length)) ||
      (promo.unlockFeatures !== undefined &&
        (!Array.isArray(promo.unlockFeatures) ||
          promo.unlockFeatures.some((feature) => !["debug", "ranked", "clans"].includes(feature)))) ||
      !Number.isFinite(startsAt) || !(Number.isFinite(endsAt) || endsAt === Infinity) ||
      endsAt <= startsAt) {
      throw new Error(`Código promocional inválido ou repetido: ${promo.code || "(sem código)"}.`);
    }
    codes.add(code);
    for (const reward of promo.rewards) {
      if (["coins", "diamonds"].includes(reward.type)) {
        if (!Number.isSafeInteger(reward.amount) || reward.amount <= 0) {
          throw new Error(`Recompensa inválida no código ${code}.`);
        }
      } else if (reward.type === "skin") {
        const skinExists = skinCategories.some((category) =>
          skinCatalog.categories[category].some((skin) => skin.id === reward.skinId)
        );
        if (!skinExists || !Number.isSafeInteger(reward.fallbackCoins) || reward.fallbackCoins <= 0) {
          throw new Error(`Skin de recompensa inválida no código ${code}.`);
        }
      } else {
        throw new Error(`Tipo de recompensa inválido no código ${code}.`);
      }
    }
  }
}

function validateRankedData(data, frames) {
  if (!data?.season?.id || !Number.isSafeInteger(data.season.durationDays) ||
    data.season.durationDays !== 14 || !Number.isFinite(Date.parse(data.season.startsAt)) ||
    !Number.isSafeInteger(data.maxTrophies) || data.maxTrophies !== 3400 ||
    !Array.isArray(data.leagues) || !data.leagues.length ||
    !Array.isArray(data.divisions) || !data.divisions.length ||
    !data.aiPlayers?.national?.length || !data.aiPlayers?.global?.length) {
    throw new Error("Os dados da Liga NEON estão incompletos ou inválidos.");
  }
  const divisionIds = new Set();
  let previousTrophies = -1;
  for (const division of data.divisions) {
    if (!division.id || divisionIds.has(division.id) ||
      !Number.isSafeInteger(division.minTrophies) || division.minTrophies < previousTrophies ||
      division.minTrophies > data.maxTrophies || !Array.isArray(division.rewards) ||
      !data.leagues.some((league) => league.id === division.leagueId)) {
      throw new Error(`Divisão ranqueada inválida: ${division.id || "(sem ID)"}.`);
    }
    divisionIds.add(division.id);
    previousTrophies = division.minTrophies;
    for (const reward of division.rewards) {
      if (!reward.id || !["coins", "diamonds", "charge", "skin", "badge"].includes(reward.type) ||
        (["coins", "diamonds", "charge"].includes(reward.type) &&
          (!Number.isSafeInteger(reward.amount) || reward.amount <= 0)) ||
        (reward.type === "skin" && typeof reward.skinId !== "string") ||
        (reward.type === "badge" && typeof reward.badgeId !== "string")) {
        throw new Error(`Recompensa ranqueada inválida: ${reward.id || "(sem ID)"}.`);
      }
    }
  }
  if (data.divisions[0].minTrophies !== 0 ||
    data.divisions[data.divisions.length - 1].minTrophies !== data.maxTrophies) {
    throw new Error("Os limites das divisões ranqueadas não cobrem a faixa de troféus.");
  }
  if (!Array.isArray(frames?.frames) || !frames.frames.some((frame) => frame.id === "default_cyan") ||
    !frames.frames.some((frame) => frame.id === "cyber_matrix") ||
    frames.frames.some((frame) => !frame.nome?.["pt-BR"] || !frame.nome?.en)) {
    throw new Error("O catálogo de molduras da Liga NEON está incompleto.");
  }
}

function integrateRankedCatalog() {
  if (!rankedFeaturesEnabled() || rankedCatalogIntegrated || !rankedSkinData || !rankedLeagueData) return;
  for (const category of skinCategories) {
    const rankedSkins = rankedSkinData.categories?.[category];
    if (!Array.isArray(rankedSkins)) throw new Error(`Catálogo ranqueado inválido: ${category}.`);
    const existingIds = new Set(skinData.categories[category].map((skin) => skin.id));
    for (const skin of rankedSkins) {
      if (existingIds.has(skin.id)) continue;
      skinData.categories[category].push({
        ...skin,
        leagueReward: true,
        rankedReward: true
      });
      existingIds.add(skin.id);
    }
  }
  const rankedRewardSkinIds = new Set(rankedLeagueData.divisions.flatMap((division) =>
    division.rewards.filter((reward) => reward.type === "skin").map((reward) => reward.skinId)));
  for (const category of skinCategories) {
    skinData.categories[category] = skinData.categories[category].map((skin) =>
      rankedRewardSkinIds.has(skin.id) ? { ...skin, leagueReward: true } : skin);
  }
  validateSkinData(skinData);
  for (const division of rankedLeagueData.divisions) {
    for (const reward of division.rewards) {
      if (reward.type === "skin" && !findSkin(reward.skinId)) {
        throw new Error(`Skin de recompensa ausente: ${reward.skinId}`);
      }
    }
  }

  const rankedBadges = [
    {
      id: "league-gold-4",
      rarity: "epic",
      symbol: "IV",
      name: { "pt-BR": "Chegou a Ouro IV", en: "Reached Gold IV" },
      description: { "pt-BR": "Alcance Ouro IV na Liga NEON.", en: "Reach Gold IV in the NEON League." },
      secret: true
    },
    {
      id: "league-platinum-4",
      rarity: "legendary",
      symbol: "IV",
      name: { "pt-BR": "Chegou a Platina IV", en: "Reached Platinum IV" },
      description: { "pt-BR": "Alcance Platina IV na Liga NEON.", en: "Reach Platinum IV in the NEON League." },
      secret: true
    },
    {
      id: "league-master-season-2",
      rarity: "mythic",
      symbol: "M",
      name: { "pt-BR": "Mestre · Temporada 2", en: "Master · Season 2" },
      description: { "pt-BR": "Alcance Mestre na Temporada 2 da Liga NEON.", en: "Reach Master in NEON League Season 2." },
      secret: true
    }
  ];
  const badgeIds = new Set(badgeData.badges.map((badge) => badge.id));
  rankedBadges.forEach((badge) => {
    if (!badgeIds.has(badge.id)) badgeData.badges.push(badge);
  });
  rankedCatalogIntegrated = true;
}

function validateStoreData(data, skinCatalog, frameCatalog) {
  const luckDrop = data?.luckDrop;
  const specialLootBox = data?.specialLootBox;
  const yearEndPack = data?.yearEndPack;
  const uncommonPack = data?.uncommonPack;
  const rarityOrder = ["common", "uncommon", "rare", "epic", "legendary"];
  if (!data?.welcomePackage?.items?.length || !luckDrop ||
    !Number.isSafeInteger(luckDrop.priceCoins) || luckDrop.priceCoins <= 0 ||
    luckDrop.multiSpinMax !== 50 ||
    !luckDrop.rarityOdds || !luckDrop.coinRewards || !Array.isArray(luckDrop.shopRewards) ||
    !Array.isArray(data.diamondPackages) || data.diamondPackages.length !== 6) {
    throw new Error("O catálogo da loja está incompleto.");
  }
  const yearEndStart = timestamp(yearEndPack?.startsAt);
  const yearEndEnd = timestamp(yearEndPack?.endsAt);
  const expectedYearEndItems = [
    { category: "ship", skinId: "ship-year-end-2027" },
    { category: "shield", skinId: "shield-new-era" },
    { category: "shot", skinId: "shot-fireworks" }
  ];
  if (yearEndPack?.title?.["pt-BR"] !== "Pacote Fim de Ano" ||
    !Number.isSafeInteger(yearEndPack?.priceDiamonds) || yearEndPack.priceDiamonds !== 1000 ||
    yearEndStart !== GAME_PATCH_RELEASE_AT ||
    yearEndEnd !== Date.parse("2027-01-01T00:00:00-03:00") ||
    !Array.isArray(yearEndPack?.items) ||
    JSON.stringify(yearEndPack.items) !== JSON.stringify(expectedYearEndItems) ||
    yearEndPack.items.some((item) =>
      !skinCatalog.categories[item.category]?.some((skin) => skin.id === item.skinId))) {
    throw new Error("O Pacote Fim de Ano deve incluir as três skins, preço e datas configurados corretamente.");
  }
  const uncommonPackSkins = (uncommonPack?.items || []).map((item) =>
    skinCatalog.categories[item.category]?.find((skin) => skin.id === item.skinId));
  const uncommonPackColors = new Set(uncommonPackSkins.map((skin) => skin?.color));
  if (uncommonPack?.title?.["pt-BR"] !== "Pacote Incomum" ||
    !Number.isSafeInteger(uncommonPack.priceCoins) || uncommonPack.priceCoins !== 10000 ||
    uncommonPack?.items?.length !== 15 ||
    new Set(uncommonPack.items.map((item) => item.skinId)).size !== 15 ||
    ["ship", "shield", "shot"].some((category) =>
      uncommonPack.items.filter((item) => item.category === category).length !== 5) ||
    uncommonPackSkins.some((skin) => !skin || skin.rarity !== "uncommon") ||
    uncommonPackColors.size !== 15) {
    throw new Error("O Pacote Incomum deve conter 15 skins incomuns de cores distintas por 10.000 moedas.");
  }
  const totalOdds = rarityOrder.reduce((total, rarity) => {
    const odds = luckDrop.rarityOdds[rarity];
    const coinsReward = luckDrop.coinRewards[rarity];
    if (!Number.isFinite(odds) || odds < 0 ||
      !Number.isSafeInteger(coinsReward) || coinsReward <= 0) {
      throw new Error(`Configuração inválida para a raridade "${rarity}" no catálogo da loja.`);
    }
    return total + odds;
  }, 0);
  if (Math.abs(totalOdds - 100) > 0.000001 || luckDrop.rarityOdds.legendary !== 1.4) {
    throw new Error("As chances do Luck Drop devem totalizar 100%, com 1,4% para a raridade lendária.");
  }
  const shopLuckDropOdds = luckDrop.shopRewards.reduce((total, reward) => total + reward.odds, 0);
  const blueLightRewards = luckDrop.shopRewards.filter((reward) => reward.type === "skin-set");
  const expectedBlueLightSkinIds = ["ship-blue", "shield-blue", "shot-blue"];
  if (Math.abs(shopLuckDropOdds - 100) > 0.000001 ||
    blueLightRewards.length !== 1 ||
    blueLightRewards[0].setId !== "blue-light" ||
    blueLightRewards[0].odds !== 1.4 ||
    JSON.stringify(blueLightRewards[0].skinIds) !== JSON.stringify(expectedBlueLightSkinIds) ||
    luckDrop.shopRewards.some((reward) =>
      !["skin-set", "coins", "charges"].includes(reward.type) ||
      !Number.isSafeInteger(reward.amount ?? 1) || reward.amount <= 0 ||
      !Number.isFinite(reward.odds) || reward.odds <= 0) ||
    expectedBlueLightSkinIds.some((skinId) =>
      !skinCatalog.categories.ship.concat(skinCatalog.categories.shield, skinCatalog.categories.shot)
        .some((skin) => skin.id === skinId))) {
    throw new Error("A Luck Drop da loja deve incluir apenas o Conjunto Luz Azul, moedas e cargas, com chances totais de 100%.");
  }
  const starsDrop = data.starsDrop;
  const starsStartsAt = Date.parse(starsDrop?.startsAt);
  const starsEndsAt = Date.parse(starsDrop?.endsAt);
  const starsTotalOdds = [
    ...(starsDrop?.planetSets || []).map((set) => set.odds),
    ...(starsDrop?.rewards || []).map((reward) => reward.odds)
  ].reduce((total, odds) => total + odds, 0);
  if (starsDrop?.title?.["pt-BR"] !== "As Estrelas" ||
    starsDrop.priceDiamonds !== 100 ||
    !Number.isFinite(starsStartsAt) || !Number.isFinite(starsEndsAt) ||
    new Date(starsStartsAt).toISOString() !== "2027-01-01T03:00:00.000Z" ||
    new Date(starsEndsAt).toISOString() !== "2027-01-15T03:00:00.000Z" ||
    starsDrop.multiSpinMax !== 50 ||
    !Array.isArray(starsDrop.planetSets) || starsDrop.planetSets.length !== 4 ||
    !Array.isArray(starsDrop.rewards) ||
    Math.abs(starsTotalOdds - 100) > 0.000001 ||
    starsDrop.planetSets.some((set) => !set.id || !Array.isArray(set.skinIds) ||
      !set.skinIds.length || !Number.isFinite(set.odds) || set.odds <= 0 ||
      set.skinIds.some((skinId) => {
        const skin = skinCatalog.categories.ship.concat(skinCatalog.categories.shield, skinCatalog.categories.shot)
          .find((entry) => entry.id === skinId);
        return !skin || skin.rarity !== "mythic";
      })) ||
    starsDrop.rewards.some((reward) => !["coins", "diamonds", "charges"].includes(reward.type) ||
      !Number.isSafeInteger(reward.amount) || reward.amount <= 0 ||
      !Number.isFinite(reward.odds) || reward.odds <= 0) ||
    starsDrop.planetSets.find((set) => set.id === "saturn")?.odds !== 1.1) {
    throw new Error("As chances de As Estrelas devem totalizar 100% e incluir os conjuntos míticos.");
  }
  const giantRoulette = data.giantRoulette;
  const giantRewards = Array.isArray(giantRoulette?.rewards) ? giantRoulette.rewards : [];
  const giantTotalOdds = giantRewards.reduce((total, reward) => total + reward.odds, 0);
  const giantGold = giantRewards.find((reward) => reward.type === "gold");
  const giantGoldRewards = Array.isArray(giantGold?.rewards) ? giantGold.rewards : [];
  const giantGoldOdds = giantGoldRewards.reduce((total, reward) => total + reward.odds, 0);
  const expectedPopstarSets = [
    ["popstar-pink", ["ship-popstar-pink", "shield-popstar-pink", "shot-popstar-pink"]],
    ["popstar-blue", ["ship-popstar-blue", "shield-popstar-blue", "shot-popstar-blue"]],
    ["popstar-green", ["ship-popstar-green", "shield-popstar-green", "shot-popstar-green"]]
  ];
  const expectedGoldRewards = [[100, 40], [300, 25], [500, 15], [2300, 10], [4000, 6], [7000, 3], [15000, 1]];
  const rouletteStart = Date.parse(giantRoulette?.startsAt);
  const rouletteEnd = Date.parse(giantRoulette?.endsAt);
  if (giantRoulette?.title?.["pt-BR"] !== "Roleta dos Gigantes" ||
    giantRoulette.priceDiamonds !== 45 ||
    !Number.isFinite(rouletteStart) || !Number.isFinite(rouletteEnd) ||
    new Date(rouletteStart).toISOString() !== "2027-01-14T03:00:00.000Z" ||
    new Date(rouletteEnd).toISOString() !== "2027-01-27T03:00:00.000Z" ||
    giantRoulette.skinSetDuplicateDiamonds !== 300 ||
    giantRoulette.profileFrameDuplicateDiamonds !== 100 ||
    !Array.isArray(giantRoulette.rewards) ||
    giantRewards.length !== 8 || giantGoldRewards.length !== 7 ||
    Math.abs(giantTotalOdds - 100) > 0.000001 ||
    giantRewards.some((reward) => !Number.isFinite(reward.odds) || reward.odds <= 0 ||
      !["skin-set", "ticket", "profile-frame", "gold"].includes(reward.type)) ||
    expectedPopstarSets.some(([setId, skinIds]) => {
      const set = giantRewards.find((reward) => reward.setId === setId);
      return !set || set.type !== "skin-set" || set.odds !== 0.3 ||
        JSON.stringify(set.skinIds) !== JSON.stringify(skinIds) ||
        skinIds.some((skinId, index) =>
          !skinCatalog.categories[["ship", "shield", "shot"][index]]
            .some((skin) => skin.id === skinId && skin.rarity === "mythic"));
    }) ||
    [[1, 5], [3, 3.5], [5, 2.5]].some(([amount, odds]) =>
      !giantRewards.some((reward) => reward.type === "ticket" &&
        reward.amount === amount && reward.odds === odds)) ||
    !giantRewards.some((reward) => reward.type === "profile-frame" &&
      reward.frameId === "popstar_pack_rgb" && reward.odds === 35) ||
    !frameCatalog?.frames.some((frame) => frame.id === "popstar_pack_rgb") ||
    giantGold?.odds !== 53.1 ||
    Math.abs(giantGoldOdds - 100) > 0.000001 ||
    expectedGoldRewards.some(([amount, odds]) =>
      !giantGoldRewards.some((reward) => reward.amount === amount && reward.odds === odds))) {
    throw new Error("A Roleta dos Gigantes deve ter datas, prêmios e probabilidades configurados corretamente.");
  }
  const specialSkinOdds = specialLootBox?.skinIds?.length * specialLootBox?.skinOdds;
  const specialCoinOdds = Array.isArray(specialLootBox?.coinRewards)
    ? specialLootBox.coinRewards.reduce((total, reward) => total + reward.odds, 0)
    : 0;
  const specialStart = Date.parse(specialLootBox?.startsAt);
  const specialEnd = Date.parse(specialLootBox?.endsAt);
  if (!specialLootBox || specialLootBox.title?.["pt-BR"] !== "Inicial Box Especial!" ||
    !Number.isSafeInteger(specialLootBox.priceDiamonds) || specialLootBox.priceDiamonds !== 600 ||
    specialLootBox.multiSpinMax !== 50 ||
    !Array.isArray(specialLootBox.skinIds) || specialLootBox.skinIds.length !== 4 ||
    new Set(specialLootBox.skinIds).size !== 4 || specialLootBox.skinOdds !== 3.1 ||
    Math.abs(specialSkinOdds + specialCoinOdds - 100) > 0.000001 ||
    !Number.isFinite(specialStart) || !Number.isFinite(specialEnd) ||
    new Date(specialStart).toISOString() !== "2026-12-08T03:00:00.000Z" ||
    new Date(specialEnd).toISOString() !== "2026-12-25T03:00:00.000Z" ||
    !Array.isArray(specialLootBox.coinRewards) ||
    ![100, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000].every((amount) =>
      specialLootBox.coinRewards.some((reward) => reward.amount === amount &&
        Number.isFinite(reward.odds) && reward.odds >= 0)) ||
    specialLootBox.coinRewards.some((reward) =>
      !Number.isSafeInteger(reward.amount) || reward.amount <= 0 ||
      !Number.isFinite(reward.odds) || reward.odds < 0) ||
    specialLootBox.coinRewards.find((reward) => reward.amount === 100000)?.odds !== 0.3 ||
    specialLootBox.skinIds.some((skinId) => !skinCatalog.categories.ship.some((skin) =>
      skin.id === skinId && skin.rarity === "mythic"))) {
    throw new Error("A Caixa Especial deve ter as quatro skins, datas, preço e chances configurados corretamente.");
  }
  const missionDrop = data.missionLuckDrop;
  const missionOdds = [
    ...Object.values(missionDrop?.chargeOdds || {}),
    ...(missionDrop?.coinRewards || []).map((reward) => reward.odds)
  ];
  if (!missionDrop || ![1, 3, 5, 7].every((amount) =>
    Number.isFinite(missionDrop.chargeOdds[amount]) && missionDrop.chargeOdds[amount] >= 0) ||
    !Array.isArray(missionDrop.coinRewards) ||
    ![100, 500, 1000, 3500, 5000].every((amount) =>
      missionDrop.coinRewards.some((reward) => reward.amount === amount &&
        Number.isFinite(reward.odds) && reward.odds >= 0)) ||
    Math.abs(missionOdds.reduce((total, odds) => total + odds, 0) - 100) > 0.000001 ||
    missionDrop.chargeOdds[1] !== 48 || missionDrop.chargeOdds[7] !== 0.4) {
    throw new Error("As chances da Luck Drop de missão devem somar 100%, incluindo 48% para uma carga e 0,4% para sete.");
  }
  const exclusiveShip = skinCatalog.categories.ship.find((skin) => skin.id === luckDrop.exclusiveSkinId);
  if (!exclusiveShip || exclusiveShip.rarity !== "legendary" || exclusiveShip.shape !== "void-neon") {
    throw new Error("A skin lendária exclusiva do Luck Drop não foi encontrada.");
  }
  const packageSkinIds = new Set();
  for (const item of data.welcomePackage.items) {
    const skinExists = skinCatalog.categories[item.category]?.some((skin) => skin.id === item.skinId);
    if (!skinExists || packageSkinIds.has(item.skinId)) {
      throw new Error(`Skin inválida ou repetida no Pacote Inicial: ${item.skinId || "(sem ID)"}.`);
    }
    packageSkinIds.add(item.skinId);
  }
  const packageIds = new Set();
  for (const pack of data.diamondPackages) {
    if (!pack.id || packageIds.has(pack.id) ||
      !Number.isSafeInteger(pack.diamonds) || pack.diamonds < 100 || pack.diamonds > 7800 ||
      !Number.isSafeInteger(pack.priceMoneyVoid) || pack.priceMoneyVoid <= 0) {
      throw new Error("Pacote de diamantes inválido no catálogo da loja.");
    }
    packageIds.add(pack.id);
  }
  if (!Array.isArray(data.diamondSkins) || data.diamondSkins.length !== 3) {
    throw new Error("A loja de diamantes deve conter as três skins configuradas.");
  }
  const diamondSkinIds = new Set();
  for (const offer of data.diamondSkins) {
    if (!offer.id || diamondSkinIds.has(offer.id) || !skinCategories.includes(offer.category) ||
      !skinCatalog.categories[offer.category]?.some((skin) => skin.id === offer.skinId) ||
      !Number.isSafeInteger(offer.priceDiamonds) || offer.priceDiamonds <= 0) {
      throw new Error(`Oferta de skin por diamantes inválida ou repetida: ${offer.id || "(sem ID)"}.`);
    }
    diamondSkinIds.add(offer.id);
  }
  const expectedDiamondCoinPackages = [[1000, 50], [5000, 500], [10000, 1000], [100000, 5000]];
  if (!Array.isArray(data.diamondCoinPackages) ||
    data.diamondCoinPackages.length !== expectedDiamondCoinPackages.length ||
    expectedDiamondCoinPackages.some(([coins, price], index) =>
      data.diamondCoinPackages[index]?.coins !== coins ||
      data.diamondCoinPackages[index]?.priceDiamonds !== price) ||
    new Set(data.diamondCoinPackages.map((offer) => offer.id)).size !== expectedDiamondCoinPackages.length) {
    throw new Error("Os pacotes de Neon-moedas por diamantes estão incompletos ou inválidos.");
  }
  const decemberOffers = data.decemberDiamondOffers;
  const decemberStart = Date.parse("2026-12-10T00:00:00-03:00");
  const decemberEnd = Date.parse("2026-12-26T00:00:00-03:00");
  if (Date.parse(decemberOffers?.startsAt) !== decemberStart ||
    Date.parse(decemberOffers?.endsAt) !== decemberEnd ||
    decemberOffers.season?.id !== "december-season-pack" ||
    decemberOffers.season.priceDiamonds !== 500 || decemberOffers.season.coins !== 15000 ||
    decemberOffers.season.passLevels !== 5 || decemberOffers.season.skinId !== "ship-betelgeuse" ||
    decemberOffers.gold?.id !== "december-gold-pack" ||
    decemberOffers.gold.priceDiamonds !== 1700 || decemberOffers.gold.coins !== 50000 ||
    decemberOffers.christmasGift?.id !== "christmas-gift-2026" ||
    Date.parse(decemberOffers.christmasGift.startsAt) !== Date.parse("2026-12-25T00:00:00-03:00") ||
    Date.parse(decemberOffers.christmasGift.endsAt) !== decemberEnd ||
    decemberOffers.christmasGift.coins !== 5000 ||
    JSON.stringify(decemberOffers.christmasGift.skinIds) !==
      JSON.stringify(["shield-christmas-leaf-wreath", "shot-christmas-leaves"]) ||
    !skinCatalog.categories.ship.some((skin) => skin.id === decemberOffers.season.skinId) ||
    !skinCatalog.categories.shield.some((skin) =>
      skin.id === decemberOffers.christmasGift.skinIds?.[0] && skin.shape === "leaf-wreath") ||
    !skinCatalog.categories.shot.some((skin) =>
      skin.id === decemberOffers.christmasGift.skinIds?.[1] && skin.shape === "leaf-cluster")) {
    throw new Error("As ofertas de diamantes de dezembro estão incompletas ou inválidas.");
  }
  const expectedCoinSkinBases = { ship: 1000, shield: 750, shot: 500 };
  const expectedRarityIncreases = { common: 5, uncommon: 1, rare: 7, epic: 12, legendary: 21 };
  const presale = data.passPresale;
  const presaleStart = Date.parse(presale?.startsAt);
  const presaleEnd = Date.parse(presale?.endsAt);
  const presaleSkins = Array.isArray(presale?.skinIds)
    ? presale.skinIds.map((skinId) => skinCategories
      .map((category) => skinCatalog.categories[category].find((skin) => skin.id === skinId))
      .find(Boolean))
    : [];
  const coinShopSkins = skinCategories.flatMap((category) =>
    skinCatalog.categories[category].filter((skin) => skin.coinShop === true));
  if (JSON.stringify(data.coinSkinBasePrices) !== JSON.stringify(expectedCoinSkinBases) ||
    JSON.stringify(data.coinSkinRarityIncreasePercent) !== JSON.stringify(expectedRarityIncreases) ||
    coinShopSkins.length !== 15 ||
    coinShopSkins.some((skin) => !expectedRarityIncreases[skin.rarity]) ||
    !presale || presaleStart !== Date.parse("2026-12-31T03:00:00.000Z") ||
    presaleEnd !== Date.parse("2027-01-01T03:00:00.000Z") || presale.priceDiamonds !== 750 ||
    presale.diamondReward !== 300 || presale.level !== 15 ||
    presale.seasonId !== "solar-system-2027" ||
    JSON.stringify(presale.skinIds) !== JSON.stringify(["ship-tempest", "shield-tempest", "shot-tempest"]) ||
    presaleSkins.some((skin) => !skin || skin.rarity !== "legendary")) {
    throw new Error("A pré-venda do Passe ou a loja de skins por moedas está incompleta ou inválida.");
  }
  const loginEvent = data.neonLoginEvent;
  const expectedLoginRewards = [
    ["coins", 1000], ["diamonds", 25], ["coins", 1500], ["skill-cards", 1],
    ["vault-item", "luck-day-drop"], ["coins", 2500], ["skill-cards", 2], ["diamonds", 50],
    ["coins", 5000], ["badge", "new-era"], ["skill-cards", 3], ["vault-item", "luck-day-drop"],
    ["diamonds", 100], ["coins", 10000], ["skill-cards", 5], ["vault-item", "luck-day-drop"],
    ["coins", 25000], ["diamonds", 250], ["skill-cards", 10], ["skill-cards", 25]
  ];
  const expectedLuckDayRewards = [
    ["coins", 100, 48], ["coins", 1000, 25], ["coins", 10000, 5], ["coins", 100000, 0.5],
    ["diamonds", 100, 13], ["diamonds", 500, 4], ["diamonds", 700, 2],
    ["diamonds", 900, 1.2], ["diamonds", 1500, 1], ["diamonds", 10000, 0.3]
  ];
  const loginBadge = badgeData?.badges.find((badge) => badge.id === "new-era");
  const loginOddsTotal = loginEvent?.luckDayRewards?.reduce((total, reward) => total + reward.odds, 0) || 0;
  const skillCardDrop = data.skillCardDrop;
  const expectedSkillCardRewards = [
    [1, 70], [2, 15], [5, 8], [10, 4], [25, 2], [50, 0.8], [100, 0.2]
  ];
  const skillCardOddsTotal = skillCardDrop?.rewards?.reduce((total, reward) => total + reward.odds, 0) || 0;
  if (!loginEvent || loginEvent.id !== "neon-solar-2027" ||
    timestamp(loginEvent.startsAt) !== GAME_VERSION_12_RELEASE_AT ||
    timestamp(loginEvent.endsAt) !== Date.parse("2027-01-26T00:00:00-03:00") ||
    loginEvent.maxRewards !== 20 || loginEvent.rewards?.length !== expectedLoginRewards.length ||
    !expectedLoginRewards.every(([type, value], index) => {
      const reward = loginEvent.rewards[index];
      return reward.day === index + 1 && reward.type === type &&
        (type === "coins" || type === "diamonds" || type === "skill-cards"
          ? reward.amount === value
          : type === "vault-item" ? reward.itemType === value : reward.badgeId === value);
    }) ||
    !Array.isArray(loginEvent.luckDayRewards) ||
    !expectedLuckDayRewards.every(([type, amount, odds], index) => {
      const reward = loginEvent.luckDayRewards[index];
      return reward?.type === type && reward.amount === amount && reward.odds === odds;
    }) ||
    Math.abs(loginOddsTotal - 100) > 0.000001 ||
    skillCardDrop?.chance !== 5 || skillCardDrop.rewards?.length !== expectedSkillCardRewards.length ||
    !expectedSkillCardRewards.every(([amount, odds], index) =>
      skillCardDrop.rewards[index]?.amount === amount && skillCardDrop.rewards[index]?.odds === odds) ||
    Math.abs(skillCardOddsTotal - 100) > 0.000001 ||
    !loginBadge || loginBadge.rarity !== "epic") {
    throw new Error("O evento Neon Solar e as chances de cartas de habilidade estão incompletos ou inválidos.");
  }
}

function selectedSkin(category) {
  const fallback = {
    ship: { id: "ship-common", color: "#31eaff", shape: "triangle" },
    shield: { id: "shield-common", color: "#31eaff", shape: "circle" },
    shot: { id: "shot-common", color: "#31eaff", shape: "line" }
  };
  const skin = skinData?.categories?.[category]?.find((entry) => entry.id === selectedSkins[category]);
  if (category === "ship" && skin?.id === "ship-christmas-ornament") {
    return { ...skin, color: christmasOrnamentColors[christmasOrnamentStage(currentChristmasScore())] };
  }
  if (category === "ship" && skin?.id === "ship-christmas-tree") {
    return { ...skin, treeLevel: account?.battlePass?.selectedTreeLevel || account?.battlePass?.treeLevel || 1 };
  }
  if (category === "ship" && skin?.id === "ship-sun") {
    const sunStage = account?.battlePass?.sunStage || 1;
    const stageSkinId = ["ship-sun", "ship-sun-white", "ship-sun-red-giant"][sunStage - 1];
    const stageSkin = findSkin(stageSkinId) || skin;
    return { ...skin, ...stageSkin, id: skin.id, sunStage };
  }
  if (category === "shield" && skin?.id === "shield-sun-crown") {
    const stage = Math.min(account?.battlePass?.sunShieldStage || 1, account?.battlePass?.sunLevel || 1);
    return { ...skin, artwork: skin.artwork?.stages?.[stage - 1] || skin.artwork };
  }
  if (category === "shield" && skin?.id === "shield-christmas-lights") {
    return { ...skin, lightsMode: account?.battlePass?.lightsMode || "off" };
  }
  return skin || fallback[category];
}

function hasSkinAccess(accountData, skinId) {
  return Boolean(accountData && (
    accountData.ownedSkins.includes(skinId) ||
    (Number.isSafeInteger(accountData.trialSkinExpiresAt?.[skinId]) &&
      accountData.trialSkinExpiresAt[skinId] > Date.now()) ||
    (accountData.adminMode === true && getAdminPreviewSkinIds(accountData).has(skinId)) ||
    (isDevelopmentVersion() && rankedSkinData &&
      Object.values(rankedSkinData.categories).flat().some((skin) => skin.id === skinId))
  ));
}

function getAdminPreviewSkinIds(accountData = account) {
  if (accountData?.adminMode !== true) return new Set();
  const passSkinIds = (solarSystemBattlePassData?.levels || []).flatMap((level) =>
    ["free", "premium"].flatMap((track) =>
      (level[track] || []).filter((reward) => reward.type === "skin").map((reward) => reward.skinId)
    ));
  const passDropSkinIds = solarSystemBattlePassData?.luckDrop?.skinIds || [];
  const event = eventData?.events?.find((entry) => entry.id === "joia-do-sistema-2027");
  const eventSkinIds = [
    ...(event?.milestoneRewards || []).map((reward) => reward.skinId),
    ...(event?.shop?.skinOffers || []).map((offer) => offer.skinId)
  ];
  const starSetSkinIds = (storeData?.starsDrop?.planetSets || [])
    .flatMap((set) => set.skinIds || []);
  const rankedSkinIds = isDevelopmentVersion()
    ? Object.values(rankedSkinData?.categories || {}).flat().map((skin) => skin.id)
    : [];
  const previewSkinIds = new Set([
    ...passSkinIds,
    ...passDropSkinIds,
    ...eventSkinIds,
    ...starSetSkinIds,
    ...rankedSkinIds,
    "ship-sun-white",
    "ship-sun-red-giant"
  ]);
  return new Set([...previewSkinIds].filter((skinId) => findSkin(skinId)));
}

function expireSkinTrials() {
  if (!account?.trialSkinExpiresAt) return;
  const activeTrials = Object.fromEntries(Object.entries(account.trialSkinExpiresAt)
    .filter(([, expiresAt]) => Number.isSafeInteger(expiresAt) && expiresAt > Date.now()));
  if (Object.keys(activeTrials).length === Object.keys(account.trialSkinExpiresAt).length) return;
  persistAccount({ ...account, trialSkinExpiresAt: activeTrials });
}

const christmasOrnamentColors = ["#ef3340", "#35d56a", "#ffd45c", "#e7edf5"];
const christmasOrnamentStages = ["ornamentRed", "ornamentGreen", "ornamentGold", "ornamentSilver"];
const CHRISTMAS_ORNAMENT_UNLOCK_SCORE = 550000;

function currentChristmasScore() {
  return game.eventId === "natal-2026"
    ? game.score
    : account?.eventProgress?.["natal-2026"] || 0;
}

function christmasOrnamentStage(score) {
  if (score < CHRISTMAS_ORNAMENT_UNLOCK_SCORE) return 0;
  return Math.min(3, Math.floor((score - CHRISTMAS_ORNAMENT_UNLOCK_SCORE) / 500));
}

function renderBattlePassReward(reward, level, track, unlocked, claimed) {
  let content = "";
  if (reward.type === "drop") content = t("passRewardDrop");
  else if (reward.type === "charge") content = t("passRewardCharge");
  else if (reward.type === "starting-charge") {
    const ability = STARTING_ABILITIES.find((entry) => entry.id === reward.abilityId);
    if (!ability) throw new Error(`Habilidade inicial inválida no nível ${level} do Passe Neon.`);
    content = t("passRewardStartingCharge")
      .replace("{amount}", String(reward.amount))
      .replace("{ability}", t(ability.title));
  }
  else if (reward.type === "coins") {
    content = t("passRewardCoins").replace("{amount}", reward.amount.toLocaleString(language));
  } else if (reward.type === "empty") content = t("passRewardEmpty");
  else if (reward.type === "skin" || reward.type === "skin-trial") {
    const skin = findSkin(reward.skinId);
    if (!skin) throw new Error(`Skin de recompensa não encontrada: ${reward.skinId}.`);
    const rewardLabel = reward.type === "skin-trial" ? "passRewardSkinTrial" : "passRewardSkin";
    content = `${escapeHtml(t(rewardLabel).replace("{name}", localizedText(skin.name)))}<span class="${escapeHtml(skinVisualClass(skin))}" style="--skin-color:${escapeHtml(skin.color)};--accent-color:${escapeHtml(skin.accentColor || skin.color)}" aria-hidden="true"></span>`;
  } else if (reward.type === "name-color") {
    const color = NAME_COLORS[reward.color];
    if (!color) throw new Error(`Cor de nome inválida no nível ${level} do Passe Neon.`);
    content = `${escapeHtml(t("passRewardNameColor").replace("{name}", t(color.label)))}<span class="name-color-swatch" style="--name-color:${escapeHtml(color.css)}" aria-hidden="true"></span>`;
  } else if (reward.type === "profile-frame") {
    const frame = profileFrameData?.frames.find((entry) => entry.id === reward.frameId);
    if (!frame) throw new Error(`Banner de perfil inválido no nível ${level} do Passe Neon.`);
    content = `${escapeHtml(t("passRewardProfileFrame").replace("{name}", localizedText(frame.nome)))}<span class="profile-pass-emblem" aria-hidden="true">☀</span>`;
  } else {
    throw new Error(`Tipo de recompensa não reconhecido: ${reward.type}.`);
  }
  const isLocked = !unlocked || (track === "premium" && !account.battlePass.premium);
  const status = claimed
    ? t("passRewardReceived")
    : isLocked
      ? track === "premium" && !account.battlePass.premium
        ? t("passPremiumLocked")
        : t("passRewardLocked")
      : t("passRewardUnlocked");
  return `<div class="pass-track-reward pass-track-${track}">
    <strong>${escapeHtml(t(track === "free" ? "passTrackFree" : "passTrackGold"))}</strong>
    <span>${content}</span>
    <small class="${claimed ? "pass-reward-earned" : isLocked ? "pass-reward-locked" : ""}">${escapeHtml(status)}</small>
  </div>`;
}

function formatSeasonCountdown(milliseconds, formatKey = "passSeasonCountdownFormat") {
  const totalSeconds = Math.ceil(Math.max(0, milliseconds) / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return t(formatKey)
    .replace("{days}", String(days))
    .replace("{hours}", String(hours).padStart(2, "0"))
    .replace("{minutes}", String(minutes).padStart(2, "0"))
    .replace("{seconds}", String(seconds).padStart(2, "0"));
}

function updateBattlePassCountdown(now = Date.now()) {
  const countdown = $("#battle-pass-season-countdown");
  const endsAt = timestamp(battlePassData?.endsAt);
  if (!Number.isFinite(endsAt)) {
    countdown.hidden = true;
    countdown.textContent = "";
    return;
  }
  const remaining = endsAt - now;
  countdown.hidden = false;
  countdown.textContent = remaining > 0
    ? t("passSeasonEndsIn").replace("{time}", formatSeasonCountdown(remaining))
    : t("passSeasonEnded");
}

function renderBattlePass() {
  if (!battlePassData || !account) return;
  const progress = account.battlePass;
  const solarSeason = battlePassData.seasonId === "solar-system-2027";
  $(".battle-pass-panel").classList.toggle("solar-season", solarSeason);
  $("#battle-pass-token-label").textContent = t(solarSeason ? "solarPassTokens" : "battlePassTokens");
  $("#battle-pass-title").textContent = localizedText(battlePassData.seasonName) || t("battlePass");
  updateBattlePassCountdown();
  const maximumLevel = progress.level >= battlePassData.levels.length;
  const extras = $("#battle-pass-extras");
  extras.hidden = !maximumLevel;
  $("#battle-pass-extra-count").textContent = t("battlePassExtrasProgress")
    .replace("{current}", String(progress.extraTokens))
    .replace("{required}", "15");
  const extraProgress = progress.extraTokens / 15 * 100;
  $("#battle-pass-extra-progress-fill").style.width = `${extraProgress}%`;
  $("#battle-pass-extra-progress-fill").parentElement.setAttribute("aria-valuenow", String(progress.extraTokens));
  const required = maximumLevel ? 0 : battlePassData.levelRequirements[progress.level - 1];
  const progressPercent = required ? progress.tokens / required * 100 : 100;
  $("#battle-pass-level").textContent = `${progress.level} / ${battlePassData.levels.length}`;
  $("#battle-pass-token-count").textContent = maximumLevel
    ? "MAX"
    : `${progress.tokens} / ${required}`;
  $("#battle-pass-progress-fill").style.width = `${progressPercent}%`;
  $("#battle-pass-progress-fill").parentElement.setAttribute("aria-valuenow", String(Math.round(progressPercent)));
  $("#battle-pass-status").textContent = maximumLevel
    ? t("battlePassMaxLevel")
    : t("passNextLevel").replace("{level}", String(progress.level + 1));
  const premiumButton = $("#buy-battle-pass-premium");
  const voucherButton = $("#activate-pass-voucher");
  voucherButton.hidden = !account.premiumPassVouchers || progress.premium;
  voucherButton.disabled = voucherButton.hidden;
  voucherButton.textContent = t("battlePassVoucherActivate")
    .replace("{count}", String(account.premiumPassVouchers));
  premiumButton.disabled = progress.premium;
  premiumButton.classList.toggle("battle-pass-premium-owned", progress.premium);
  premiumButton.textContent = progress.premium
    ? t("battlePassPremiumActive")
    : `${t("battlePassBuy")} · ${battlePassData.priceDiamonds.toLocaleString(language)} ${t("diamonds")}`;
  const dropButton = $("#open-battle-pass-drop");
  const passDropCount = vaultItemCount("pass-drop");
  dropButton.disabled = passDropCount <= 0;
  dropButton.textContent = `${t("battlePassOpenDrop")} · ${passDropCount}`;
  const freeClaimed = new Set(progress.freeClaimed);
  const premiumClaimed = new Set(progress.premiumClaimed);
  $("#battle-pass-level-list").innerHTML = battlePassData.levels.map((level) => {
    const unlocked = level.level <= progress.level;
    const rewards = (track) => level[track].map((reward) =>
      renderBattlePassReward(
        reward,
        level.level,
        track,
        unlocked,
        (track === "free" ? freeClaimed : premiumClaimed).has(level.level)
      )
    ).join("");
    return `<article class="battle-pass-level-card${unlocked ? " unlocked" : ""}${level.level === progress.level ? " current" : ""}" data-pass-level="${level.level}">
      <div class="pass-level-heading"><span class="pass-level-diamond"><span>${level.level}</span></span><strong>${escapeHtml(t("passLevelLabel").replace("{level}", String(level.level)))}</strong></div>
      <div class="pass-level-rewards">
        <div class="pass-track-column pass-track-column-free">${rewards("free")}</div>
        <div class="pass-track-column pass-track-column-premium">${rewards("premium")}</div>
      </div>
    </article>`;
  }).join("");
}

function updateBattlePassVisibility() {
  const previousCatalog = battlePassData;
  selectBattlePassCatalog();
  if (account && previousCatalog !== battlePassData &&
    account.battlePass.seasonId !== battlePassData?.seasonId) {
    updateAccount(account);
    return;
  }
  const visible = Boolean(battlePassData && Date.now() >= battlePassData.visibleFrom);
  document.body.classList.toggle("solar-pass-theme", visible && battlePassData?.seasonId === "solar-system-2027");
  $$('[data-screen="battle-pass"]').forEach((button) => { button.hidden = !visible; });
  if (!visible && $("#screen-battle-pass").classList.contains("active")) showScreen("home");
}

function openBattlePassPurchase() {
  if (!account || account.battlePass.premium) return;
  const cost = battlePassData.priceDiamonds;
  $("#battle-pass-purchase-balance").textContent = formatCurrencyBalance(account.diamonds);
  $("#battle-pass-purchase-cost").textContent = cost.toLocaleString(language);
  $("#battle-pass-purchase-after").textContent = Math.max(0, account.diamonds - cost).toLocaleString(language);
  $("#battle-pass-purchase-error").textContent = account.diamonds < cost ? t("battlePassInsufficientDiamonds") : "";
  $("#confirm-battle-pass-purchase").disabled = account.diamonds < cost;
  $("#battle-pass-purchase-dialog").showModal();
}

function purchaseBattlePassPremium() {
  if (!account || account.battlePass.premium) return;
  const button = $("#confirm-battle-pass-purchase");
  button.disabled = true;
  $("#battle-pass-purchase-error").textContent = "";
  try {
    const cost = battlePassData.priceDiamonds;
    if (account.diamonds < cost) throw new Error(t("battlePassInsufficientDiamonds"));
    let updatedAccount = {
      ...account,
      diamonds: account.diamonds - cost,
      battlePass: { ...account.battlePass, premium: true }
    };
    updatedAccount = grantBattlePassRewardsThrough(updatedAccount, "premium", updatedAccount.battlePass.level);
    updatedAccount = recordBadge(updatedAccount, "first-diamond-purchase");
    const gainedVaultItem = findAddedVaultItem(account.vaultItems, updatedAccount.vaultItems);
    persistAccount(updatedAccount);
    $("#battle-pass-purchase-dialog").close();
    showPassUnlockAnimation();
    showToast(t("battlePassPurchased"));
    if (gainedVaultItem) promptVaultAcquisition(gainedVaultItem.item, 1);
  } catch (error) {
    $("#battle-pass-purchase-error").textContent = error.message;
    button.disabled = account.diamonds < battlePassData.priceDiamonds;
  }
}

function showPassUnlockAnimation() {
  const dialog = $("#pass-unlock-dialog");
  if (dialog.open) dialog.close();
  dialog.showModal();
  setTimeout(() => {
    if (dialog.open) dialog.close();
  }, 2800);
}

async function activatePassVoucher() {
  if (!account?.cloudUid || !account.premiumPassVouchers || account.battlePass.premium) return;
  const ownerUid = account.cloudUid;
  const button = $("#activate-pass-voucher");
  button.disabled = true;
  try {
    const response = await cloudRequest("/api/neon-store/activate-pass", {
      method: "POST",
      body: { seasonId: battlePassData.seasonId }
    });
    if (account?.cloudUid !== ownerUid) return;
    let updated = normalizeAccount({ ...account, ...response.state });
    updated = grantBattlePassRewardsThrough(updated, "premium", updated.battlePass.level);
    persistAccount(updated);
    showPassUnlockAnimation();
    showToast(t("battlePassPurchased"));
  } catch (error) {
    showToast(error.message);
    button.disabled = false;
  }
}

function applyBattlePassRewardsToLevel(nextAccount, level, track, catalog = battlePassData) {
  const progress = nextAccount.battlePass;
  const claimedKey = track === "free" ? "freeClaimed" : "premiumClaimed";
  if (progress[claimedKey].includes(level)) return nextAccount;
  let next = {
    ...nextAccount,
    battlePass: {
      ...progress,
      [claimedKey]: [...progress[claimedKey], level]
    },
    ownedSkins: [...nextAccount.ownedSkins],
    ownedNameColors: [...nextAccount.ownedNameColors],
    trialSkinExpiresAt: { ...nextAccount.trialSkinExpiresAt }
  };
  for (const reward of catalog.levels[level - 1][track]) {
    if (reward.type === "coins") {
      next.coins += reward.amount;
    } else if (reward.type === "charge") {
      next.battlePass.abilityCharges += 1;
    } else if (reward.type === "starting-charge") {
      const currentCharges = next.battlePass.startingAbilityCharges[reward.abilityId];
      const updatedCharges = currentCharges + reward.amount;
      if (!Number.isSafeInteger(updatedCharges)) throw new Error(t("rewardBalanceError"));
      next.battlePass.startingAbilityCharges = {
        ...next.battlePass.startingAbilityCharges,
        [reward.abilityId]: updatedCharges
      };
    } else if (reward.type === "drop") {
      next = addVaultItem(next, "pass-drop").account;
    } else if (reward.type === "skin") {
      if (!next.ownedSkins.includes(reward.skinId)) {
        next.ownedSkins.push(reward.skinId);
        if (reward.skinId === "ship-christmas-tree" && next.battlePass.treeLevel === 0) {
          next.battlePass.treeLevel = 1;
        }
      } else {
        next.coins += 500;
      }
    } else if (reward.type === "skin-trial") {
      if (!next.ownedSkins.includes(reward.skinId)) {
        const existingExpiry = next.trialSkinExpiresAt[reward.skinId] || 0;
        next.trialSkinExpiresAt[reward.skinId] =
          Math.max(Date.now(), existingExpiry) + reward.durationDays * 24 * 60 * 60 * 1000;
      }
    } else if (reward.type === "name-color") {
      if (!next.ownedNameColors.includes(reward.color)) {
        next.ownedNameColors.push(reward.color);
      }
    } else if (reward.type === "profile-frame") {
      next.ownedProfileFrames = [...new Set([...(next.ownedProfileFrames || []), reward.frameId])];
    }
  }
  return next;
}

function grantBattlePassRewardsThrough(nextAccount, track, targetLevel, catalog = battlePassData) {
  let updated = nextAccount;
  for (let level = 1; level <= targetLevel; level++) {
    updated = applyBattlePassRewardsToLevel(updated, level, track, catalog);
  }
  return updated;
}

function collectBattlePassToken() {
  if (!canCollectPassTokens()) return false;
  const currentLevel = account.battlePass.level;
  if (currentLevel >= battlePassData.levels.length) {
    const extraCount = account.battlePass.extraTokens + 1;
    let updatedAccount = {
      ...account,
      battlePass: { ...account.battlePass, extraTokens: extraCount >= 15 ? 0 : extraCount }
    };
    let message = "";
    if (extraCount >= 15) {
      const roll = Math.random();
      if (roll < 0.5) {
        const amount = Math.floor(Math.random() * 3000) + 1;
        updatedAccount.coins += amount;
        message = t("battlePassExtraCoins").replace("{amount}", amount.toLocaleString(language));
      } else if (roll < 0.75) {
        const ability = STARTING_ABILITIES[Math.floor(Math.random() * STARTING_ABILITIES.length)];
        const amount = Math.floor(Math.random() * 15) + 1;
        updatedAccount.battlePass.startingAbilityCharges[ability.id] += amount;
        message = t("battlePassExtraCharges")
          .replace("{amount}", String(amount))
          .replace("{ability}", t(ability.title));
      } else {
        const amount = Math.floor(Math.random() * 90) + 1;
        updatedAccount.skillCards += amount;
        message = t("battlePassExtraCards").replace("{amount}", String(amount));
      }
    }
    try {
      persistAccount(updatedAccount);
      if (message) showToast(message);
      renderBattlePass();
    } catch (error) {
      showToast(error.message);
      return false;
    }
    return true;
  }
  const tokens = account.battlePass.tokens + 1;
  const required = battlePassData.levelRequirements[currentLevel - 1];
  const levelUp = tokens >= required;
  const nextLevel = levelUp ? currentLevel + 1 : currentLevel;
  let updatedAccount = {
    ...account,
    battlePass: {
      ...account.battlePass,
      level: nextLevel,
      tokens: levelUp ? 0 : tokens
    }
  };
  if (levelUp) {
    updatedAccount = applyBattlePassRewardsToLevel(updatedAccount, nextLevel, "free");
    if (updatedAccount.battlePass.premium) {
      updatedAccount = applyBattlePassRewardsToLevel(updatedAccount, nextLevel, "premium");
    }
  }
  let gainedVaultItem = null;
  try {
    const previousVaultItems = account.vaultItems;
    persistAccount(updatedAccount);
    gainedVaultItem = findAddedVaultItem(previousVaultItems, account.vaultItems);
  } catch (error) {
    showToast(error.message);
    return false;
  }
  if (levelUp) {
    const notice = gainedVaultItem ? "battlePassLevelUpWithDrop" : "battlePassLevelUp";
    showToast(t(notice).replace("{level}", String(nextLevel)));
    requestAnimationFrame(() => {
      const card = $(`[data-pass-level="${nextLevel}"]`);
      card?.classList.add("level-up");
    });
  }
  return true;
}

function canCollectPassTokens(now = Date.now()) {
  return Boolean(account && battlePassData && (account.adminMode || now >= battlePassData.visibleFrom) &&
    account.battlePass.level <= battlePassData.levels.length);
}

function collectFrostEventToken() {
  const event = eventData?.events.find((entry) => entry.id === FROST_TOKEN_EVENT_ID);
  const now = Date.now();
  if (!account || game.eventId !== FROST_TOKEN_EVENT_ID || !event ||
    event.startsAt > now || event.endsAt <= now) return false;
  const frostTokenRace = account.frostTokenRace || { tokens: 0, boostExpiresAt: 0 };
  const amount = frostTokenRace.boostExpiresAt > now ? 3 : 1;
  try {
    persistAccount({
      ...account,
      frostTokenRace: {
        ...frostTokenRace,
        tokens: Math.min(Number.MAX_SAFE_INTEGER, frostTokenRace.tokens + amount)
      }
    });
  } catch (error) {
    showToast(error.message);
    return false;
  }
  showToast(t("frostTokenCollected").replace("{amount}", String(amount)));
  return true;
}

function openBattlePassDrop() {
  if (vaultItemCount("pass-drop") === 0) return;
  showScreen("vault");
  selectedVaultItemId = normalizeVaultItems(account?.vaultItems)
    .find((item) => item.type === "pass-drop")?.id || null;
  renderVault();
}

function rollBattlePassDropReward() {
  const rarityOrder = ["common", "uncommon", "rare", "epic", "legendary"];
  const roll = crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * 100;
  let cumulative = 0;
  const rarity = rarityOrder.find((entry) => {
    cumulative += battlePassData.luckDrop.rarityOdds[entry];
    return roll < cumulative;
  }) || "legendary";
  const availableSkins = getBattlePassDropEligibleSkins(rarity);
  if (availableSkins.length) {
    const skin = availableSkins[
      Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * availableSkins.length)
    ];
    return { type: "skin", skinId: skin.id, rarity, source: "pass" };
  }
  return {
    type: "coins",
    amount: battlePassData.luckDrop.coinRewards?.[rarity] || battlePassData.luckDrop.duplicateCoins,
    rarity,
    source: "pass"
  };
}

function renderSkins() {
  if (!skinData || !account) return;
  const adminPreviewSkinIds = getAdminPreviewSkinIds(account);
  const favorites = normalizeFavoriteSkins(account.favoriteSkins)[activeSkinCategory];
  const list = sortSkinsByRarity(skinData.categories[activeSkinCategory].filter((skin) =>
    hasSkinAccess(account, skin.id) || adminPreviewSkinIds.has(skin.id) ||
    skin.id === storeData?.luckDrop?.exclusiveSkinId
  ).filter((skin) => (activeSkinCategory !== "ship" || !SUN_STAGE_SKIN_IDS.has(skin.id)) &&
    (skin.id !== "ship-void-neon" || ownedSkins.has(skin.id))), favorites, skinSortOrder);
  const activeEvents = (skinData.events || []).filter((event) =>
    event.category === activeSkinCategory && Number.isFinite(event.endsAt) && event.endsAt > Date.now()
  );
  const grid = $("#skin-grid");
  grid.setAttribute("aria-labelledby", `skin-tab-${activeSkinCategory}`);
  $$("[data-skin-category]").forEach((tab) => {
    const selected = tab.dataset.skinCategory === activeSkinCategory;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  const sortToggle = $("#skin-sort-toggle");
  sortToggle.textContent = t(skinSortOrder === "asc" ? "skinSortAscending" : "skinSortDescending");
  sortToggle.setAttribute("aria-label", sortToggle.textContent);
  grid.innerHTML = list.map((skin) => {
    const selected = selectedSkins[activeSkinCategory] === skin.id;
    const favorite = favorites.includes(skin.id);
    const owned = ownedSkins.has(skin.id);
    const available = hasSkinAccess(account, skin.id);
    const adminPreviewOnly = adminPreviewSkinIds.has(skin.id) && !owned;
    const trialExpiresAt = account.trialSkinExpiresAt?.[skin.id];
    const trialCopy = adminPreviewOnly
      ? `<small>${escapeHtml(t("admSeasonSkinPreview"))}</small>`
      : !owned && trialExpiresAt > Date.now()
        ? `<small>${escapeHtml(t("skinTrialUntil").replace("{date}", new Date(trialExpiresAt).toLocaleDateString(language)))}</small>`
        : "";
    const eligible = skin.id !== "ship-special-ice" || upgradeValue("hull") > 4;
    const rarity = skinData.rarities[skin.rarity];
    const ornament = skin.evolutive === true;
    const ornamentStage = ornament ? christmasOrnamentStage(currentChristmasScore()) : 0;
    const tree = skin.id === "ship-christmas-tree";
    const sun = skin.id === "ship-sun";
    const sunStage = account.battlePass.sunStage || 1;
    const sunStageSkin = sun
      ? findSkin(["ship-sun", "ship-sun-white", "ship-sun-red-giant"][sunStage - 1])
      : null;
    const skinColor = ornament ? christmasOrnamentColors[ornamentStage] : sunStageSkin?.color || skin.color;
    const ornamentProgress = Math.max(0, currentChristmasScore() - CHRISTMAS_ORNAMENT_UNLOCK_SCORE) % 500;
    const ornamentCopy = ornament
      ? `<small>${escapeHtml(t("ornamentEvolution")
        .replace("{stage}", t(christmasOrnamentStages[ornamentStage]))
        .replace("{bonus}", String(ornamentStage))
        .replace("{progress}", String(ornamentStage === 3 ? 500 : ornamentProgress)))}</small>`
      : "";
    const attributeCopy = skin.attributes
      ? `<small class="skin-attribute">${escapeHtml(localizedText(skin.attributes))}</small>`
      : "";
    const visualData = tree
      ? ` data-tree-level="${account.battlePass.selectedTreeLevel || account.battlePass.treeLevel || 1}"`
      : sun
        ? ` data-sun-stage="${sunStage}"`
      : skin.id === "shield-christmas-lights"
        ? ` data-lights-mode="${account.battlePass.lightsMode}"`
        : skin.id === "shield-new-era"
          ? ` data-inscription="${language === "pt-BR" ? "NOVA ERA" : "NEW ERA"}"`
        : "";
    const card = `<button class="skin-card skin-card-layout rarity-${skin.rarity}${selected ? " selected" : ""}${favorite ? " skin-card-favorite" : ""}${skin.id === "ship-void-neon" ? " skin-card-void-neon" : ""}" type="button" data-skin-id="${escapeHtml(skin.id)}" style="--rarity-color:${escapeHtml(rarity.color)};--skin-color:${escapeHtml(skinColor)};--accent-color:${escapeHtml(skin.accentColor || skinColor)};--skin-opacity:${skin.opacity || 1}" aria-pressed="${selected}"${available && eligible ? "" : " disabled"}>
      <span class="skin-card-copy"><strong>${escapeHtml(localizedText(skin.name))}</strong><span>${escapeHtml(localizedText(skin.description))}</span><small>${escapeHtml(t("rarity"))}: ${escapeHtml(localizedText(rarity))}</small>${trialCopy}${attributeCopy}${ornamentCopy}${hasEquippedShipSkill(skin.id) ? `<small class="skin-skill-equipped-marker">✦ ${escapeHtml(t("shipSkillEquipped"))}</small>` : ""}</span>
      <span class="${escapeHtml(skinVisualClass(skin))}"${visualData} aria-hidden="true"></span>
      <span class="skin-card-action">${!available ? escapeHtml(t("luckDropExclusive")) : !eligible ? escapeHtml(t("iceHullRequirement")) : selected ? escapeHtml(t("equipped")) : escapeHtml(t("equip"))}</span>
    </button>`;
    const favoriteButton = `<button class="skin-favorite-toggle${favorite ? " active" : ""}" type="button" data-skin-favorite="${escapeHtml(skin.id)}" aria-pressed="${favorite}" aria-label="${escapeHtml(t(favorite ? "skinFavoriteRemove" : "skinFavoriteAdd"))}" title="${escapeHtml(t(favorite ? "skinFavoriteRemove" : "skinFavoriteAdd"))}">${favorite ? "★" : "☆"}</button>`;
    const stageControls = selected && owned
      ? tree
        ? renderTreeEvolutionCardControls()
        : sun
          ? renderSolarEvolutionCardControls()
          : skin.id === "shield-sun-crown" && ownedSkins.has("ship-sun")
            ? renderSolarShieldEvolutionCardControls()
            : skin.id === "shield-christmas-lights"
              ? renderLightsModeCardControls()
            : ""
      : "";
    const skillControl = activeSkinCategory === "ship" && owned &&
      ["epic", "legendary", "mythic"].includes(skin.rarity)
      ? `<button class="skin-skill-configure" type="button" data-configure-ship-skill="${escapeHtml(skin.id)}" aria-label="${escapeHtml(t("shipSkillsTitle"))}" title="${escapeHtml(t("shipSkillsTitle"))}">+</button>`
      : "";
    return `<article class="skin-card-group skin-card-favorite-group">${card}${favoriteButton}${skillControl}${stageControls}</article>`;
  }).join("") + activeEvents.map((event) => {
    const skin = event.skin;
    const rarity = skinData.rarities[skin.rarity];
    return `<button class="skin-card skin-card-layout event-skin" type="button" data-event-skin="${escapeHtml(event.id)}" style="--rarity-color:${escapeHtml(rarity.color)};--skin-color:${escapeHtml(skin.color)}">
      <span class="skin-card-copy"><strong>🔒 ${escapeHtml(localizedText(skin.name))}</strong><span>${escapeHtml(localizedText(skin.description))}</span><small>${escapeHtml(localizedText(event.title))} · ${escapeHtml(formatDuration(event.endsAt - Date.now()))}</small></span>
      <span class="${escapeHtml(skinVisualClass(skin))}" aria-hidden="true"></span>
      <span class="skin-card-action">${escapeHtml(t("eventLocked"))}</span>
    </button>`;
  }).join("");
  renderSkinExtras();
}

function sortSkinsByRarity(skins, favoriteIds, order = "asc") {
  const rarityOrder = ["common", "uncommon", "rare", "epic", "legendary", "mythic"];
  const direction = order === "desc" ? -1 : 1;
  return skins.map((skin, index) => ({ skin, index, favorite: favoriteIds.includes(skin.id) }))
    .sort((left, right) => {
      if (left.favorite !== right.favorite) return left.favorite ? -1 : 1;
      const rarityDifference = (rarityOrder.indexOf(left.skin.rarity) - rarityOrder.indexOf(right.skin.rarity)) * direction;
      return rarityDifference || left.index - right.index;
    })
    .map(({ skin }) => skin);
}

function toggleSkinFavorite(skinId) {
  if (!account || !skinData?.categories?.[activeSkinCategory]?.some((skin) => skin.id === skinId)) return;
  const favoriteSkins = normalizeFavoriteSkins(account.favoriteSkins);
  const current = favoriteSkins[activeSkinCategory];
  if (current.includes(skinId)) {
    favoriteSkins[activeSkinCategory] = current.filter((id) => id !== skinId);
  } else {
    if (current.length >= 12) {
      showToast(t("skinFavoritesLimit"));
      return;
    }
    favoriteSkins[activeSkinCategory] = [...current, skinId];
  }
  try {
    persistAccount({ ...account, favoriteSkins });
    renderSkins();
  } catch (error) {
    showToast(error.message);
  }
}

function renderTreeEvolutionCardControls() {
  const treeLevel = account.battlePass.treeLevel || 1;
  const selectedTreeLevel = account.battlePass.selectedTreeLevel || treeLevel;
  return `<section class="skin-extras-panel skin-card-level-controls">
    <h3>${escapeHtml(t("treeEvolution"))}</h3>
    <p>${escapeHtml(t("treeEvolutionHint"))}</p>
    <div class="tree-evolution-previews">${[1, 2, 3].map((level) =>
    `<button class="tree-evolution-preview${selectedTreeLevel === level ? " active" : ""}" type="button" data-tree-selected-level="${level}"${level > treeLevel ? " disabled" : ""} aria-pressed="${selectedTreeLevel === level}">
        <span class="skin-visual christmas-tree" data-tree-level="${level}" style="--skin-color:${level === 1 ? "#35d56a" : level === 2 ? "#42ee78" : "#62f7ff"}" aria-hidden="true"></span>
        <span>${escapeHtml(t("treeLevel").replace("{level}", String(level)))}</span>
      </button>`
  ).join("")}</div>
    <div class="tree-evolution-actions">${[2, 3].map((level) => {
    const cost = battlePassData.treeEvolutionCosts[level - 1];
    const label = level <= treeLevel
      ? t("treeEvolutionCurrent")
      : t("treeEvolutionBuy").replace("{amount}", cost.toLocaleString(language));
    return `<button class="small-button" type="button" data-tree-evolution-level="${level}"${level <= treeLevel || account.diamonds < cost ? " disabled" : ""}>${escapeHtml(label)}</button>`;
  }).join("")}</div>
    <p>${escapeHtml(t("treeEvolutionCurrent"))}: ${treeLevel}/3</p>
  </section>`;
}

function renderSolarEvolutionCardControls() {
  const solarStage = account.battlePass.sunStage || 1;
  const solarLevel = account.battlePass.sunLevel || 1;
  return `<section class="skin-extras-panel skin-card-level-controls">
    <h3>${escapeHtml(t("solarEvolution"))}</h3>
    <p>${escapeHtml(t("solarEvolutionHint"))}</p>
    <div class="tree-evolution-previews">${["ship-sun", "ship-sun-white", "ship-sun-red-giant"].map((skinId, index) => {
    const stageSkin = findSkin(skinId);
    const selected = solarStage === index + 1;
    const title = t(["solarStageCommon", "solarStageWhite", "solarStageRedGiant"][index]);
    return `<button class="tree-evolution-preview${selected ? " active" : ""}" type="button" data-sun-stage="${index + 1}"${index + 1 > solarLevel ? " disabled" : ""} aria-pressed="${selected}">
      <span class="skin-visual sun-orb" style="--skin-color:${escapeHtml(stageSkin.color)};--accent-color:${escapeHtml(stageSkin.accentColor)}" aria-hidden="true"></span>
      <span>${escapeHtml(title)}</span>
    </button>`;
  }).join("")}</div>
    <p>${escapeHtml(t("solarEvolutionUnlocked"))}: ${solarLevel}/3</p>
    <div class="tree-evolution-actions">${[2, 3].map((level) => {
    const cost = battlePassData.treeEvolutionCosts[level - 1];
    return `<button class="small-button" type="button" data-sun-evolution-level="${level}"${level <= solarLevel || account.diamonds < cost ? " disabled" : ""}>${escapeHtml(t("solarEvolutionBuy").replace("{amount}", cost.toLocaleString(language)))}</button>`;
  }).join("")}</div>
  </section>`;
}

function renderSolarShieldEvolutionCardControls() {
  const solarShieldStage = account.battlePass.sunShieldStage || 1;
  const solarLevel = account.battlePass.sunLevel || 1;
  return `<section class="skin-extras-panel skin-card-level-controls">
    <h3>${escapeHtml(t("solarShieldEvolution"))}</h3>
    <p>${escapeHtml(t("solarShieldEvolutionHint"))}</p>
    <div class="tree-evolution-previews">${["ship-sun", "ship-sun-white", "ship-sun-red-giant"].map((skinId, index) => {
    const stageSkin = findSkin(skinId);
    const stage = index + 1;
    const selected = solarShieldStage === stage;
    const title = t(["solarStageCommon", "solarStageWhite", "solarStageRedGiant"][index]);
    return `<button class="tree-evolution-preview${selected ? " active" : ""}" type="button" data-sun-shield-stage="${stage}"${stage > solarLevel ? " disabled" : ""} aria-pressed="${selected}">
      <span class="skin-visual sun-orb" style="--skin-color:${escapeHtml(stageSkin.color)};--accent-color:${escapeHtml(stageSkin.accentColor)}" aria-hidden="true"></span>
      <span>${escapeHtml(title)}</span>
    </button>`;
  }).join("")}</div>
  </section>`;
}

function renderLightsModeCardControls() {
  const lightsMode = account.battlePass.lightsMode || "off";
  return `<section class="skin-extras-panel skin-card-level-controls">
    <h3>${escapeHtml(t("lightsModeTitle"))}</h3>
    <p>${escapeHtml(t("lightsPreview"))}</p>
    <div class="tree-evolution-previews lights-mode-previews">${LIGHTS_MODES.map((mode) =>
    `<button class="tree-evolution-preview${lightsMode === mode ? " active" : ""}" type="button" data-lights-mode-option="${mode}" aria-pressed="${lightsMode === mode}">
        <span class="skin-visual christmas-lights" data-lights-mode="${mode}" aria-hidden="true"></span>
        <span>${escapeHtml(t(`lightsMode${mode[0].toUpperCase()}${mode.slice(1)}`))}</span>
      </button>`
  ).join("")}</div>
  </section>`;
}

function renderSkinExtras() {
  const extras = $("#skin-extras");
  if (!extras || !account) return;
  const selectedShield = selectedSkins.shield;
  const hasGoldenStarShield = selectedShield === "shield-golden-star" && ownedSkins.has("shield-golden-star");
  const goldenStarPanel = activeSkinCategory === "shield" && hasGoldenStarShield
    ? `<section class="skin-extras-panel">
      <h3>${escapeHtml(t("goldShieldRotation"))}</h3>
      <label class="toggle-control"><input id="rotate-golden-shield" type="checkbox"${settings.goldShieldRotates ? " checked" : ""}><span>${escapeHtml(t("rotateShield"))}</span></label>
    </section>`
    : "";
  extras.innerHTML = goldenStarPanel;
}

function selectSunStage(stage) {
  if (!account || !ownedSkins.has("ship-sun") || !Number.isInteger(stage) ||
    stage < 1 || stage > (account.battlePass.sunLevel || 1)) return;
  try {
    persistAccount({
      ...account,
      battlePass: { ...account.battlePass, sunStage: stage }
    });
  } catch (error) {
    showToast(error.message);
  }
}

function purchaseSunEvolution(level, spendConfirmed = false) {
  const currentLevel = account?.battlePass?.sunLevel || 1;
  if (!account || !ownedSkins.has("ship-sun") ||
    !Number.isInteger(level) || level !== currentLevel + 1 || level > 3) return;
  const cost = battlePassData.treeEvolutionCosts[level - 1];
  if (!spendConfirmed) {
    openSpendConfirmation({
      title: t("solarEvolution"),
      description: t("spendDescription"),
      currency: "diamonds",
      amount: cost,
      onConfirm: () => purchaseSunEvolution(level, true)
    });
    return;
  }
  if (account.diamonds < cost) {
    showToast(t("insufficientDiamonds"));
    return false;
  }
  try {
    persistAccount(recordBadge({
      ...account,
      diamonds: account.diamonds - cost,
      battlePass: {
        ...account.battlePass,
        sunLevel: level,
        sunStage: level,
        sunShieldStage: level
      }
    }, "first-diamond-purchase"));
    showToast(t("solarEvolutionSuccess").replace("{level}", String(level)));
    renderSkins();
    return true;
  } catch (error) {
    showToast(error.message);
    return false;
  }
}

function selectSunShieldStage(stage) {
  if (!account || !ownedSkins.has("ship-sun") || !ownedSkins.has("shield-sun-crown") ||
    !Number.isInteger(stage) || stage < 1 || stage > (account.battlePass.sunLevel || 1)) return;
  try {
    persistAccount({
      ...account,
      battlePass: { ...account.battlePass, sunShieldStage: stage }
    });
  } catch (error) {
    showToast(error.message);
  }
}

function purchaseChristmasTreeEvolution(level, spendConfirmed = false) {
  if (!account || !ownedSkins.has("ship-christmas-tree") ||
    !Number.isInteger(level) || level !== account.battlePass.treeLevel + 1 || level > 3) return;
  const cost = battlePassData.treeEvolutionCosts[level - 1];
  if (!spendConfirmed) {
    openSpendConfirmation({
      title: t("treeEvolution"),
      description: t("spendDescription"),
      currency: "diamonds",
      amount: cost,
      onConfirm: () => purchaseChristmasTreeEvolution(level, true)
    });
    return;
  }
  if (account.diamonds < cost) {
    showToast(t("insufficientDiamonds"));
    return false;
  }
  try {
    persistAccount(recordBadge({
      ...account,
      diamonds: account.diamonds - cost,
      battlePass: { ...account.battlePass, treeLevel: level, selectedTreeLevel: level }
    }, "first-diamond-purchase"));
    showToast(t("treeEvolutionSuccess").replace("{level}", String(level)));
    renderSkins();
    return true;
  } catch (error) {
    showToast(error.message);
    return false;
  }
}

function selectChristmasTreeLevel(level) {
  if (!account || !ownedSkins.has("ship-christmas-tree") ||
    !Number.isInteger(level) || level < 1 || level > (account.battlePass.treeLevel || 1)) return;
  try {
    persistAccount({
      ...account,
      battlePass: { ...account.battlePass, selectedTreeLevel: level }
    });
    renderSkins();
  } catch (error) {
    showToast(error.message);
  }
}

function updateChristmasLightsMode(mode) {
  if (!account || !LIGHTS_MODES.includes(mode) || !ownedSkins.has("shield-christmas-lights")) return;
  try {
    persistAccount({
      ...account,
      battlePass: { ...account.battlePass, lightsMode: mode }
    });
    renderSkins();
  } catch (error) {
    showToast(error.message);
  }
}

function showEvent(eventId, allowEnded = false) {
  const listedEvent = eventData?.events.find((item) =>
    item.id === eventId && (allowEnded || item.endsAt > Date.now())
  );
  if (listedEvent) {
    activeEventCountdown = {
      startsAt: timestamp(listedEvent.startsAt),
      endsAt: timestamp(listedEvent.endsAt)
    };
    $("#event-title").textContent = localizedText(listedEvent.title);
    $("#event-description").textContent = localizedText(listedEvent.description);
    $("#event-back").dataset.screen = "events";
    renderEventDetails(listedEvent);
    showScreen("event");
    updateEventCountdown();
    return;
  }
  const event = skinData.events?.find((item) =>
    item.id === eventId && (allowEnded || item.endsAt > Date.now())
  );
  if (!event) {
    showToast(t("eventNotFound"));
    return;
  }
  $("#event-tabs").hidden = true;
  $("#event-details-panel").hidden = false;
  $("#event-shop-panel").hidden = true;
  $("#event-progress").hidden = true;
  $("#play-event-button").hidden = true;
  activeEventCountdown = { startsAt: null, endsAt: timestamp(event.endsAt) };
  $("#event-title").textContent = localizedText(event.title) || event.id;
  $("#event-description").textContent = localizedText(event.description);
  $("#event-back").dataset.screen = "skins";
  showScreen("event");
  updateEventCountdown();
}

function renderPauseMissions() {
  if (!missionData) return;
  renderDailyScoreChallenge();
  const remaining = currentSet().missions.filter((mission) => {
    const total = missionProgress(mission) + (game.runMissionProgress[mission.id] || 0);
    return total < mission.goal;
  });
  $("#pause-mission-list").innerHTML = remaining.length ? remaining.map((mission) => {
    const progress = missionProgress(mission) + (game.runMissionProgress[mission.id] || 0);
    return `<article class="pause-mission"><strong>${escapeHtml(localizedText(mission.title) || mission.id)}</strong><span>${progress} / ${mission.goal}</span></article>`;
  }).join("") : `<p>${escapeHtml(missionState.expiresAt ? t("missionCompleteToast") : t("allRunMissionsComplete"))}</p>`;
}

function commitRunProgress(runProgress = game.runMissionProgress) {
  const newlyCompleted = [];
  for (const mission of currentSet().missions) {
    const previous = missionProgress(mission);
    const staged = runProgress[mission.id] || 0;
    if (staged > 0) missionState.progress[mission.id] = Math.min(mission.goal, previous + staged);
    if (previous < mission.goal && missionProgress(mission) >= mission.goal) newlyCompleted.push(mission);
  }
  if (newlyCompleted.length && settings.missionPopups) {
    newlyCompleted.forEach((mission, index) => {
      setTimeout(() => showToast(`${t("missionComplete")}: ${localizedText(mission.title) || mission.id}`), index * 3800);
    });
  }
  const wasComplete = missionState.expiresAt !== null;
  maybeStartMissionTimer();
  if (missionState.expiresAt !== null && !wasComplete && newlyCompleted.length && settings.missionPopups) {
    setTimeout(() => showToast(t("missionCompleteToast")), newlyCompleted.length * 3800);
  }
  saveMissionState();
  renderMissions();
}

function formatDuration(milliseconds) {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
}

let scheduledUpdateTimeout = 0;
let scheduledUpdateCountdown = 0;

function isScheduledUpdateActive(now = Date.now()) {
  return now >= SCHEDULED_UPDATE_START_AT && now < SCHEDULED_UPDATE_END_AT;
}

function updateScheduledUpdateCountdown() {
  $("#scheduled-update-countdown").textContent = formatDuration(
    Math.max(0, SCHEDULED_UPDATE_END_AT - Date.now())
  );
}

function updateScheduledUpdateState() {
  const dialog = $("#scheduled-update-dialog");
  if (isScheduledUpdateActive()) {
    if (!dialog.open) {
      if (game.running) showGameOverlay("paused");
      dialog.showModal();
    }
    updateScheduledUpdateCountdown();
    if (!scheduledUpdateCountdown) {
      scheduledUpdateCountdown = setInterval(updateScheduledUpdateCountdown, 1000);
    }
    return;
  }
  if (dialog.open) dialog.close();
  if (scheduledUpdateCountdown) {
    clearInterval(scheduledUpdateCountdown);
    scheduledUpdateCountdown = 0;
  }
  updateReleaseUi();
}

function scheduleScheduledUpdate() {
  if (scheduledUpdateTimeout) clearTimeout(scheduledUpdateTimeout);
  updateScheduledUpdateState();
  const now = Date.now();
  const nextTransition = now < SCHEDULED_UPDATE_START_AT
    ? SCHEDULED_UPDATE_START_AT
    : now < SCHEDULED_UPDATE_END_AT
      ? SCHEDULED_UPDATE_END_AT
      : 0;
  if (nextTransition) {
    scheduledUpdateTimeout = setTimeout(scheduleScheduledUpdate, Math.max(1, nextTransition - now));
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function showScreen(name) {
  if (isScheduledUpdateActive()) return;
  if (name === "admin" && !hasAdminPanelAccess()) return;
  if (name === "adm" && !account?.admEnabled) return;
  if (name === "friends" && !account?.cloudUid && !isGuestAccount()) {
    showToast(t("cloudApiUnavailable"));
    return;
  }
  if (name === "clans" && !account?.cloudUid && !isGuestAccount()) {
    showToast(t("cloudApiUnavailable"));
    return;
  }
  if (name === "clans" && !clanFeaturesEnabled()) {
    showToast(t("clanUnavailable"));
    return;
  }
  if (name === "battle-pass" && battlePassData && Date.now() < battlePassData.visibleFrom &&
    !account?.adminMode) {
    showToast(t("battlePassUnavailable"));
    return;
  }
  if (name !== "accuracy" && accuracyAttemptActive) finishAccuracyAttempt(false);
  $$(".screen").forEach((screen) => {
    const active = screen.id === `screen-${name}`;
    screen.classList.toggle("active", active);
    screen.hidden = !active;
  });
  setMusicScene(name);
  $("#login-event-side-button").hidden = name !== "home" || !account;
  document.body.classList.toggle("game-screen-active", name === "game");
  $("#quick-nav").classList.remove("is-open");
  $("#quick-nav-toggle").setAttribute("aria-expanded", "false");
  $("#quick-nav-toggle").setAttribute("aria-label", t("menuOpen"));
  $("#quick-nav-toggle span").textContent = "☰";
  if (name === "settings") {
    const paused = game.overlayMode === "paused";
    $("#settings-return-to-game").hidden = !paused;
    $("#settings-back-button").hidden = paused;
  }
  if (name === "missions") renderMissions();
  if (name === "skins") renderSkins();
  if (name === "store") renderStore();
  if (name === "vault") renderVault();
  if (name === "login-event") renderLoginEvent();
  if (name === "diamonds") renderDiamondPackages();
  if (name === "accuracy") renderAccuracyScreen();
  if (name === "events") renderEvents();
  if (name === "badges") renderBadges();
  if (name === "profile") {
    renderOwnProfile();
    void loadOwnProfile();
  }
  if (name === "adm") renderAdmScreen();
  if (name === "friends") {
    renderFriends();
    void loadFriends();
  }
  if (name === "clans") {
    renderClans();
    void loadClans();
  }
  if (name === "accounts") renderNeonAccounts();
  if (name === "admin") {
    $("#admin-creator-tools").hidden = !hasPermanentAdminPanelAccess();
    $("#admin-player-search-status").textContent = "";
    void loadBannedPlayers();
  }
  if (name === "battle-pass") renderBattlePass();
  if (name === "leaderboard") updateWeeklyCompetitionClock();
  if (name === "starting-skills") renderStartingSkills();
  if (name === "inbox") {
    void loadFriends({ silent: true });
    void refreshAdminGiftInbox();
    const unreadMessages = account?.inbox.messages.some((message) => !message.read);
    if (unreadMessages) {
      try {
        persistAccount({
          ...account,
          inbox: {
            ...account.inbox,
            messages: account.inbox.messages.map((message) => ({ ...message, read: true }))
          }
        });
      } catch (error) {
        showToast(error.message);
      }
    }
    activeInboxTab = "messages";
    renderInbox();
  }
  if (name === "evolution") {
    configureEvolutionView(shipSkillOnlyView);
    if (shipSkillOnlyView) renderShipSkills();
    else renderUpgrades();
  }
  if (name === "leaderboard") void loadLeaderboard("national");
}

async function openPublicProfile(uid) {
  const requestId = ++profileRequestId;
  const dialog = $("#player-profile-dialog");
  activeAdminProfileUid = uid;
  activePublicProfile = null;
  activeAdminProfileBanned = false;
  $("#admin-player-actions").hidden = !hasAdminPanelAccess();
  $("#friend-gift-center").hidden = true;
  $("#admin-toggle-creator").hidden = !hasPermanentAdminPanelAccess();
  $("#player-profile-inventory").hidden = true;
  $("#player-profile-inventory").replaceChildren();
  $("#friend-profile-action").hidden = true;
  $("#friend-resource-gift-action").hidden = true;
  $("#admin-player-status").textContent = "";
  $("#player-profile-title").textContent = t("playerProfile");
  $("#player-profile-score").textContent = t("leaderboardLoading");
  $("#player-profile-badges").replaceChildren();
  $("#player-profile-ranked-history").hidden = true;
  $("#player-profile-ranked-history").replaceChildren();
  $("#player-profile-passes").hidden = true;
  $("#player-profile-passes").replaceChildren();
  if (!dialog.open) dialog.showModal();
  try {
    let response;
    let isFriend = false;
    if (hasAdminPanelAccess()) {
      response = await adminRequest(`/api/admin/players/${encodeURIComponent(uid)}`);
    } else if (account?.cloudUid) {
      const social = await cloudRequest("/api/friends");
      if (requestId !== profileRequestId) return;
      friendsData = {
        friends: Array.isArray(social.friends) ? social.friends : [],
        incoming: Array.isArray(social.incoming) ? social.incoming : [],
        outgoing: Array.isArray(social.outgoing) ? social.outgoing : []
      };
      isFriend = friendsData.friends.some((friend) => friend.uid === uid);
      activePublicProfile = {
        isFriend,
        isPending: friendsData.outgoing.some((request) => request.uid === uid),
        requestFromUid: friendsData.incoming.find((request) => request.uid === uid)?.id || ""
      };
      response = isFriend
        ? await cloudRequest(`/api/friends/${encodeURIComponent(uid)}/profile`)
        : await cloudRequest(`/api/profiles/${encodeURIComponent(uid)}`, { auth: false });
    } else {
      response = await cloudRequest(`/api/profiles/${encodeURIComponent(uid)}`, { auth: false });
    }
    if (requestId !== profileRequestId) return;
    const profile = response.profile;
    activePublicProfile = { ...activePublicProfile, ...profile, isFriend };
    renderLeagueSummary($("#player-profile-league"), profile.rankedLeague);
    renderRankedSeasonHistory($("#player-profile-ranked-history"), profile.rankedLeague, Boolean(profile.rankedLeague));
    renderBattlePassCollection(
      $("#player-profile-passes"),
      profile.ownedBattlePassSeasons || [],
      profile.battlePassCollectionVisible !== false
    );
    applyProfileFrame($("#player-profile-frame"), profile.equippedProfileFrame);
    activeAdminProfileBanned = profile.banned === true;
    $("#admin-player-actions").hidden = !hasAdminPanelAccess();
    $("#admin-toggle-ban").textContent = t(activeAdminProfileBanned ? "unbanAccount" : "banAccount");
    const creatorToggle = $("#admin-toggle-creator");
    creatorToggle.hidden = !hasPermanentAdminPanelAccess();
    creatorToggle.textContent = t(profile.creatorOfficial === true ? "creatorRevoke" : "creatorGrant");
    $("#player-profile-title").textContent = profile.username;
    applyNameColor($("#player-profile-title"), profile.nameColor);
    $("#player-profile-title").classList.toggle("creator-name-gold", profile.creatorOfficial === true);
    $("#player-profile-title").classList.toggle("admin-gold-name", profile.adminRole === "permanent");
    $("#player-profile-title").classList.toggle("adm-name-rgb", profile.admEnabled === true);
    $("#player-profile-score").textContent = t("playerProfileScore")
      .replace("{score}", Number(profile.bestScore || 0).toLocaleString(language));
    if (isFriend) {
      renderFriendProfileInventory(profile);
      $("#player-profile-inventory").hidden = false;
    }
    const friendAction = $("#friend-profile-action");
    const canManageFriend = Boolean(account?.cloudUid && !hasAdminPanelAccess() && profile.uid !== account.cloudUid);
    $("#friend-gift-center").hidden = !canManageFriend;
    friendAction.hidden = !canManageFriend;
    const resourceGiftAction = $("#friend-resource-gift-action");
    resourceGiftAction.hidden = !canManageFriend || !isFriend;
    delete resourceGiftAction.dataset.friendAction;
    delete resourceGiftAction.dataset.friendUid;
    if (!resourceGiftAction.hidden) {
      resourceGiftAction.dataset.friendAction = "gift-currency";
      resourceGiftAction.dataset.friendUid = profile.uid;
      resourceGiftAction.disabled = false;
    }
    delete friendAction.dataset.friendAction;
    delete friendAction.dataset.friendUid;
    delete friendAction.dataset.friendRequestId;
    if (canManageFriend) {
      if (isFriend && profile.battlePass?.premium === true) {
        friendAction.textContent = t("friendGiftOwned");
        friendAction.disabled = true;
      } else if (activePublicProfile.requestFromUid) {
        friendAction.textContent = t("friendAccept");
        friendAction.disabled = false;
        friendAction.dataset.friendAction = "accept";
        friendAction.dataset.friendRequestId = activePublicProfile.requestFromUid;
      } else if (activePublicProfile.isPending) {
        friendAction.textContent = t("friendRequestPending");
        friendAction.disabled = true;
      } else {
        friendAction.disabled = isFriend && (
          account.admEnabled
            ? account.admPassGiftCount >= 10
            : account.diamonds < 600
        );
        friendAction.textContent = isFriend ? t("giftBattlePass") : t("addFriend");
        friendAction.dataset.friendAction = isFriend ? "gift" : "add";
        friendAction.dataset.friendUid = profile.uid;
      }
    }
    const equippedBadges = (Array.isArray(profile.equippedBadges) ? profile.equippedBadges : [])
      .map((badgeId) => [badgeId, profile.badges?.[badgeId]])
      .filter(([badgeId, earnedAt]) => badgeData?.badges.some((badge) => badge.id === badgeId) &&
        Number.isSafeInteger(earnedAt) && earnedAt > 0);
    if (!equippedBadges.length) {
      $("#player-profile-badges").textContent = t("playerProfileNoBadges");
    } else {
      $("#player-profile-badges").replaceChildren(...equippedBadges.map(([badgeId, earnedAt]) => {
        const badge = badgeData.badges.find((entry) => entry.id === badgeId);
        return createProfileBadge(badge, earnedAt, true);
      }));
    }
  } catch (error) {
    if (requestId === profileRequestId) {
      $("#player-profile-score").textContent = error.message || t("playerNotFound");
    }
  }
}

function renderFriendProfileInventory(profile) {
  const section = $("#player-profile-inventory");
  const heading = document.createElement("strong");
  heading.textContent = t("friendProfileInventory");
  const skinNames = (Array.isArray(profile.ownedSkins) ? profile.ownedSkins : [])
    .map((skinId) => findSkin(skinId))
    .filter(Boolean)
    .map((skin) => localizedText(skin.name));
  const skins = document.createElement("span");
  skins.textContent = t("friendOwnedSkins").replace("{amount}", String(skinNames.length));
  const collection = document.createElement("span");
  collection.textContent = skinNames.length ? skinNames.join(", ") : t("profileNoSkins");
  const pass = document.createElement("span");
  const battlePass = profile.battlePass || {};
  pass.textContent = `${t("friendPassLevel").replace("{level}", String(battlePass.level || 1))} · ${battlePass.premium ? t("friendPassGold") : t("friendPassSilver")}`;
  section.replaceChildren(heading, skins, collection, pass);
}

function openFriendGiftDialog(friendUid) {
  if (!account?.cloudUid || !friendsData.friends.some((friend) => friend.uid === friendUid)) return;
  activeFriendGiftUid = friendUid;
  const friendName = activePublicProfile?.uid === friendUid
    ? activePublicProfile.username
    : friendsData.friends.find((friend) => friend.uid === friendUid)?.username || t("player");
  $("#friend-gift-recipient").textContent = t("giftRecipient").replace("{username}", friendName);
  const cost = 600;
  $("#friend-gift-balance").textContent = formatCurrencyBalance(account.diamonds);
  $("#friend-gift-cost").textContent = account.admEnabled ? t("admGiftFree") : `${cost.toLocaleString(language)} ${t("diamonds")}`;
  $("#friend-gift-after").textContent = formatCurrencyBalance(account.diamonds);
  $("#friend-gift-error").textContent = account.admEnabled && account.admPassGiftCount >= 10
    ? t("admPassGiftLimit").replace("{sent}", "10")
    : !account.admEnabled && account.diamonds < cost ? t("friendGiftInsufficient") : "";
  $("#confirm-friend-gift").disabled = account.admEnabled
    ? account.admPassGiftCount >= 10
    : account.diamonds < cost;
  $("#friend-gift-dialog").showModal();
}

function updateFriendResourceGiftForm() {
  const form = $("#friend-resource-gift-form");
  if (!form || !account) return;
  const type = form.elements.type.value;
  const balance = type === "diamonds" ? account.diamonds : account.coins;
  const maximum = account.admEnabled ? (type === "diamonds" ? 1_000 : 10_000) : 1_000_000;
  const amount = form.elements.amount;
  amount.max = String(account.admEnabled ? maximum : Math.min(balance, 1_000_000));
  $("#friend-resource-gift-balance").textContent =
    `${formatCurrencyBalance(balance)} ${t(type)}`;
  const quantity = Number(amount.value);
  const cost = Number.isSafeInteger(quantity) && quantity > 0 ? quantity : 0;
  $("#friend-resource-gift-cost").textContent = `${cost.toLocaleString(language)} ${t(type)}`;
  const remaining = account.admEnabled ? balance : Math.max(0, balance - cost);
  $("#friend-resource-gift-after").textContent =
    `${formatCurrencyBalance(remaining)} ${t(type)}`;
  $("#confirm-friend-resource-gift").disabled = !Number.isSafeInteger(quantity) ||
    quantity < 1 || quantity > (account.admEnabled ? maximum : Math.min(balance, 1_000_000));
}

function openFriendResourceGiftDialog(friendUid) {
  if (!account?.cloudUid || !friendsData.friends.some((friend) => friend.uid === friendUid)) return;
  activeFriendResourceGiftUid = friendUid;
  const friendName = activePublicProfile?.uid === friendUid
    ? activePublicProfile.username
    : friendsData.friends.find((friend) => friend.uid === friendUid)?.username || t("player");
  $("#friend-resource-gift-recipient").textContent = t("giftRecipient").replace("{username}", friendName);
  const form = $("#friend-resource-gift-form");
  form.reset();
  form.elements.amount.value = "100";
  $("#friend-resource-gift-error").textContent = "";
  updateFriendResourceGiftForm();
  $("#friend-resource-gift-dialog").showModal();
}

async function confirmFriendResourceGift(event) {
  event.preventDefault();
  const friendUid = activeFriendResourceGiftUid;
  const form = event.currentTarget;
  const type = form.elements.type.value;
  const amount = Number(form.elements.amount.value);
  const button = $("#confirm-friend-resource-gift");
  if (!friendUid || !account?.cloudUid || button.disabled) return;
  const senderUid = account.cloudUid;
  button.disabled = true;
  $("#friend-resource-gift-error").textContent = "";
  try {
    const receipt = await cloudRequest(`/api/friends/${encodeURIComponent(friendUid)}/gift`, {
      method: "POST",
      body: { type, amount }
    });
    if (!receipt.gifted || !Number.isSafeInteger(receipt.balance) ||
      !Number.isSafeInteger(receipt.friendResourceGiftCount) ||
      !Number.isSafeInteger(receipt.friendGiftCoinsSpent) ||
      !Number.isSafeInteger(receipt.friendGiftDiamondsSpent)) {
      throw new Error(t("cloudApiUnavailable"));
    }
    if (account?.cloudUid === senderUid) {
      persistAccount({
        ...account,
        [type]: receipt.balance,
        friendResourceGiftCount: receipt.friendResourceGiftCount,
        friendGiftCoinsSpent: receipt.friendGiftCoinsSpent,
        friendGiftDiamondsSpent: receipt.friendGiftDiamondsSpent
      });
    }
    $("#friend-resource-gift-dialog").close();
    activeFriendResourceGiftUid = null;
    showToast(t("giftCurrencySuccess"));
  } catch (error) {
    $("#friend-resource-gift-error").textContent = error.message;
    button.disabled = false;
  }
}

async function sendFriendRequestFromProfile(friendUid, button) {
  if (!account?.cloudUid || !friendUid) return;
  button.disabled = true;
  try {
    await cloudRequest("/api/friends/requests", {
      method: "POST",
      body: { identifierType: "id", identifier: friendUid }
    });
    button.textContent = t("friendRequestPending");
    delete button.dataset.friendAction;
    await loadFriends({ silent: true });
    showToast(t("friendRequestSent"));
  } catch (error) {
    $("#player-profile-score").textContent = error.message;
    button.disabled = false;
  }
}

async function confirmFriendGift() {
  const friendUid = activeFriendGiftUid;
  const button = $("#confirm-friend-gift");
  if (!friendUid || !account || button.disabled) return;
  const senderUid = account.cloudUid;
  button.disabled = true;
  $("#friend-gift-error").textContent = "";
  try {
    const receipt = await cloudRequest(`/api/friends/${encodeURIComponent(friendUid)}/gift-pass`, {
      method: "POST",
      body: {}
    });
    if (!Number.isSafeInteger(receipt.diamonds) || !Number.isSafeInteger(receipt.friendPassGiftCount) ||
      !Number.isSafeInteger(receipt.admPassGiftCount)) {
      throw new Error(t("cloudApiUnavailable"));
    }
    if (account?.cloudUid === senderUid) {
      persistAccount({
        ...account,
        diamonds: receipt.diamonds,
        friendPassGiftCount: receipt.friendPassGiftCount,
        admPassGiftCount: receipt.admPassGiftCount
      });
    }
    if (activePublicProfile?.uid === friendUid) {
      activePublicProfile.battlePass = { ...(activePublicProfile.battlePass || {}), premium: true };
      $("#friend-profile-action").textContent = t("friendGiftOwned");
      $("#friend-profile-action").disabled = true;
    }
    $("#friend-gift-dialog").close();
    activeFriendGiftUid = null;
    showToast(t("giftPassSuccess"));
  } catch (error) {
    $("#friend-gift-error").textContent = error.message;
    button.disabled = account?.admEnabled
      ? account.admPassGiftCount >= 10
      : account?.diamonds < 600;
  }
}

async function loadBannedPlayers() {
  const list = $("#admin-banned-list");
  if (!list || !hasAdminPanelAccess()) return;
  $("#admin-status").textContent = t("leaderboardLoading");
  list.replaceChildren();
  try {
    const response = await adminRequest("/api/admin/banned");
    const players = Array.isArray(response.players) ? response.players : [];
    if (!players.length) {
      $("#admin-status").textContent = t("noBannedPlayers");
      return;
    }
    $("#admin-status").textContent = `${t("bannedPlayers")}: ${players.length}`;
    list.replaceChildren(...players.map((player) => {
      const row = document.createElement("article");
      row.className = "admin-banned-entry";
      const name = document.createElement("strong");
      name.textContent = player.username;
      const score = document.createElement("span");
      score.textContent = t("playerProfileScore")
        .replace("{score}", Number(player.bestScore || 0).toLocaleString(language));
      const button = document.createElement("button");
      button.type = "button";
      button.className = "small-button";
      button.textContent = t("unbanAccount");
      button.addEventListener("click", () => void changePlayerBan(player.uid, false));
      row.append(name, score, button);
      return row;
    }));
  } catch (error) {
    $("#admin-status").textContent = error.message;
  }
}

async function submitAdminPlayerSearch(event) {
  event.preventDefault();
  const status = $("#admin-player-search-status");
  if (!hasPermanentAdminPanelAccess()) {
    status.textContent = t("creatorAdminOnly");
    return;
  }
  const form = event.currentTarget;
  const data = new FormData(form);
  const identifier = String(data.get("identifier") || "").trim();
  if (!identifier) {
    status.textContent = t("creatorSearchError");
    return;
  }
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  status.textContent = t("leaderboardLoading");
  try {
    const query = new URLSearchParams({
      identifierType: String(data.get("identifierType")),
      identifier
    });
    const response = await adminRequest(`/api/admin/players/lookup?${query}`);
    status.textContent = "";
    await openPublicProfile(response.profile.uid);
  } catch (error) {
    status.textContent = error.message || t("creatorSearchNotFound");
  } finally {
    button.disabled = false;
  }
}

async function toggleAdminCreatorStatus() {
  if (!hasPermanentAdminPanelAccess() || !activeAdminProfileUid) {
    $("#admin-player-status").textContent = t("creatorAdminOnly");
    return;
  }
  const button = $("#admin-toggle-creator");
  button.disabled = true;
  $("#admin-player-status").textContent = "";
  try {
    const enabled = activePublicProfile?.creatorOfficial !== true;
    const response = await adminRequest(
      `/api/admin/players/${encodeURIComponent(activeAdminProfileUid)}/creator`,
      { method: "PUT", body: { enabled } }
    );
    activePublicProfile = { ...activePublicProfile, ...response.profile };
    $("#player-profile-title").classList.toggle("creator-name-gold", enabled);
    button.textContent = t(enabled ? "creatorRevoke" : "creatorGrant");
    $("#admin-player-status").textContent = t(enabled ? "creatorGranted" : "creatorRevoked");
    if (account?.cloudUid === activeAdminProfileUid) {
      updateAccount({
        ...account,
        creatorOfficial: enabled,
        badges: response.profile.badges,
        equippedBadges: response.profile.equippedBadges
      });
    }
    const equipped = (response.profile.equippedBadges || [])
      .map((badgeId) => [badgeId, response.profile.badges?.[badgeId]])
      .filter(([badgeId, earnedAt]) => badgeData?.badges.some((badge) => badge.id === badgeId) &&
        Number.isSafeInteger(earnedAt) && earnedAt > 0);
    if (equipped.length) {
      $("#player-profile-badges").replaceChildren(...equipped.map(([badgeId, earnedAt]) => {
        const badge = badgeData.badges.find((entry) => entry.id === badgeId);
        return createProfileBadge(badge, earnedAt, true);
      }));
    } else {
      $("#player-profile-badges").replaceChildren();
      $("#player-profile-badges").textContent = t("playerProfileNoBadges");
    }
  } catch (error) {
    $("#admin-player-status").textContent = error.message;
  } finally {
    button.disabled = false;
  }
}

async function changePlayerBan(uid, banned) {
  if (!hasAdminPanelAccess()) return;
  try {
    const response = await adminRequest(`/api/admin/players/${encodeURIComponent(uid)}/ban`, {
      method: "PUT",
      body: { banned }
    });
    if (activeAdminProfileUid === uid) {
      activeAdminProfileBanned = response.profile.banned;
      $("#admin-toggle-ban").textContent = t(activeAdminProfileBanned ? "unbanAccount" : "banAccount");
    }
    $("#admin-player-status").textContent = t("adminActionSuccess");
    await loadBannedPlayers();
    if (!banned && !$("#screen-leaderboard").hidden) {
      void loadLeaderboard(activeLeaderboardScope);
    }
  } catch (error) {
    $("#admin-player-status").textContent = error.message;
    $("#admin-status").textContent = error.message;
  }
}

async function loadLeaderboard(scope) {
  if (!account) return;
  if (!await advanceWeeklyCompetition()) return;
  const rotatedAccount = rotateWeeklyCompetition(account);
  if (rotatedAccount !== account) persistAccount(rotatedAccount);
  if (activeCompetitionMode === "ai") refreshAiCompetition();
  const requestId = ++leaderboardRequestId;
  activeLeaderboardScope = scope;
  $("#leaderboard-status").textContent = t("leaderboardLoading");
  $("#leaderboard-list").replaceChildren();
  $("#leaderboard-list").setAttribute("aria-busy", "true");
  $$("[data-leaderboard-scope]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.leaderboardScope === scope));
  });
  $$("[data-competition-mode]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.competitionMode === activeCompetitionMode));
  });
  $("#leaderboard-scope-tabs").hidden = activeCompetitionMode !== "players";
  $("#leaderboard-disclaimer")?.remove();
  try {
    const leaderboardUrl = activeCompetitionMode === "ai"
      ? ""
      : `/api/leaderboard?mode=weekly&week=${encodeURIComponent(account.weeklyCompetition.weekId)}${scope === "state" ? `&scope=state&region=${encodeURIComponent(account.region || "")}` : ""}`;
    const response = activeCompetitionMode === "ai"
      ? { players: getAiLeaderboardEntries() }
      : await cloudRequest(leaderboardUrl, { auth: false });
    if (requestId !== leaderboardRequestId) return;
    let entries = Array.isArray(response.players) ? response.players : [];
    entries.sort((left, right) => right.bestScore - left.bestScore || left.username.localeCompare(right.username));
    if (!entries.length) {
      const empty = document.createElement("li");
      empty.className = "leaderboard-empty";
      empty.textContent = t("leaderboardEmpty");
      $("#leaderboard-list").append(empty);
      $("#leaderboard-status").textContent = "";
      return;
    }
    $("#leaderboard-list").replaceChildren(...entries.slice(0, 100).map((entry, index) => {
      const row = document.createElement("li");
      row.className = "leaderboard-entry";
      row.tabIndex = 0;
      row.setAttribute("role", "button");
      row.setAttribute("aria-label", `${entry.username}, ${entry.bestScore.toLocaleString(language)}`);
      if (entry.uid) row.dataset.profileUid = entry.uid;
      const rank = document.createElement("span");
      rank.className = "leaderboard-entry-rank";
      rank.textContent = `#${index + 1}`;
      const player = document.createElement("span");
      player.className = "leaderboard-entry-name";
      applyNameColor(player, entry.nameColor);
      if (entry.creatorOfficial === true) player.classList.add("creator-name-gold");
      if (entry.adminRole === "permanent") player.classList.add("admin-gold-name");
      if (entry.admEnabled === true) player.classList.add("adm-name-rgb");
      player.textContent = entry.username;
      const equippedBadges = (Array.isArray(entry.equippedBadges) ? entry.equippedBadges : [])
        .map((badgeId) => badgeData?.badges.find((badge) => badge.id === badgeId))
        .filter(Boolean);
      if (equippedBadges.length) {
        const badgeList = document.createElement("small");
        badgeList.className = "leaderboard-entry-badges";
        badgeList.setAttribute("aria-label", t("playerProfileBadges"));
        equippedBadges.forEach((badge) => {
          const symbol = document.createElement("span");
          symbol.textContent = badge.symbol;
          symbol.title = localizedText(badge.name);
          badgeList.append(symbol);
        });
        player.append(badgeList);
      }
      if (scope === "national" && entry.region) {
        const region = document.createElement("small");
        region.className = "leaderboard-entry-region";
        region.textContent = entry.region;
        player.append(region);
      }
      const score = document.createElement("strong");
      score.className = "leaderboard-entry-score";
      score.textContent = entry.bestScore.toLocaleString(language);
      row.append(rank, player, score);
      let lastClickAt = 0;
      row.addEventListener("click", () => {
        if (!entry.uid) return;
        if (hasAdminPanelAccess()) {
          void openPublicProfile(entry.uid);
          return;
        }
        row.parentElement.querySelectorAll(".leaderboard-entry.selected").forEach((selected) => {
          selected.classList.remove("selected");
        });
        row.classList.add("selected");
        const now = Date.now();
        if (now - lastClickAt < 500) void openPublicProfile(entry.uid);
        lastClickAt = now;
      });
      row.addEventListener("dblclick", () => {
        if (entry.uid) void openPublicProfile(entry.uid);
      });
      row.addEventListener("contextmenu", (event) => {
        if (!entry.uid) return;
        event.preventDefault();
        void openPublicProfile(entry.uid);
      });
      row.addEventListener("keydown", (event) => {
        if (entry.uid && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          void openPublicProfile(entry.uid);
        }
      });
      return row;
    }));
    $("#leaderboard-status").textContent = "";
  } catch (error) {
    if (requestId === leaderboardRequestId) $("#leaderboard-status").textContent = error.message;
  } finally {
    if (requestId === leaderboardRequestId) $("#leaderboard-list").setAttribute("aria-busy", "false");
  }
}

function addWeeklyMedal(nextAccount, tier, mode, weekId, awardedAt = Date.now()) {
  if (!["gold", "silver", "bronze"].includes(tier) || !["players", "ai"].includes(mode)) return nextAccount;
  const medalId = `${weekId}:${tier}:${mode}`;
  if (nextAccount.medals.some((medal) => medal.id === medalId)) return nextAccount;
  return {
    ...nextAccount,
    medals: [...nextAccount.medals, { id: medalId, weekId, tier, mode, awardedAt }]
  };
}

function applyWeeklyPlacement(nextAccount, rank, mode, weekId) {
  if (rank < 1 || rank > 5) return nextAccount;
  const rewards = {
    1: { coins: 10000, drops: 15, medal: "gold" },
    2: { coins: 5000, drops: 5, medal: "silver" },
    3: { coins: 2000, drops: 3, medal: "bronze" },
    4: { coins: 1500, drops: 0 },
    5: { coins: 1500, drops: 0 }
  }[rank];
  let updated = {
    ...nextAccount,
    coins: nextAccount.coins + rewards.coins
  };
  if (rewards.drops) {
    const weekStartAt = Date.parse(`${weekId}T10:00:00-03:00`);
    const weekNumber = WeeklyCompetition.currentWindow(weekStartAt).weekNumber;
    updated = addWeeklyVaultDrops(updated, rewards.drops, weekNumber);
  }
  if (rewards.medal) {
    updated = addWeeklyMedal(updated, rewards.medal, mode, weekId);
    if (rank === 1) updated = applyGoldMedalBonus(updated);
  }
  if (rank === 1) {
    updated = { ...updated, weeklyTop1Wins: updated.weeklyTop1Wins + 1 };
    if (mode === "players") {
      updated = { ...updated, bestScore: Math.max(updated.bestScore, updated.weeklyCompetition.score) };
    }
  }
  return updated;
}

function addWeeklyVaultDrops(nextAccount, quantity, weekNumber) {
  const rarityCounts = new Map();
  for (let index = 0; index < quantity; index++) {
    const rarity = rollLuckDropRarity();
    rarityCounts.set(rarity, (rarityCounts.get(rarity) || 0) + 1);
  }
  let updated = nextAccount;
  for (const [rarity, amount] of rarityCounts) {
    updated = addVaultItem(updated, "weekly-drop", amount, { weekNumber, rarity }).account;
  }
  return updated;
}

function applyGoldMedalBonus(nextAccount) {
  const bonusPool = [
    { type: "skin", skinId: "ship-golden-star", odds: 0.7 },
    { type: "skin", skinId: "shield-golden-star", odds: 0.7 },
    { type: "skin", skinId: "shot-double-gold", odds: 0.7 },
    { type: "coins", amount: 100, odds: 40 },
    { type: "coins", amount: 200, odds: 25 },
    { type: "coins", amount: 400, odds: 15 },
    { type: "coins", amount: 600, odds: 10 },
    { type: "coins", amount: 800, odds: 5 },
    { type: "coins", amount: 1600, odds: 2.9 }
  ];
  const roll = crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000 * 100;
  let cumulative = 0;
  const bonus = bonusPool.find((reward) => {
    cumulative += reward.odds;
    return roll < cumulative;
  });
  if (!bonus) throw new Error("A recompensa da medalha de ouro está incompleta.");
  const owned = new Set(nextAccount.ownedSkins);
  const eclipseDuplicate = owned.has("shield-eclipse");
  const bonusDuplicate = bonus.type === "skin" && owned.has(bonus.skinId);
  owned.add("shield-eclipse");
  if (bonus.type === "skin" && !bonusDuplicate) owned.add(bonus.skinId);
  const bonusCoins = (bonus.type === "coins" ? bonus.amount : bonusDuplicate ? 1600 : 0) +
    (eclipseDuplicate ? 1600 : 0);
  return {
    ...nextAccount,
    coins: nextAccount.coins + bonusCoins,
    ownedSkins: [...owned]
  };
}

async function settlePreviousWeek() {
  if (!account) return false;
  const previous = account.weeklyCompetition;
  const thisWeek = currentWeekId();
  if (!previous.weekId || previous.weekId === thisWeek || account.settledWeeks.includes(previous.weekId)) return true;
  let updated = account;
  try {
    if (account.leaderboardOptIn && account.cloudUid && previous.score > 0) {
      const response = await cloudRequest(`/api/leaderboard?mode=weekly&week=${encodeURIComponent(previous.weekId)}`, { auth: false });
      const players = Array.isArray(response.players) ? response.players : [];
      const rank = players.findIndex((player) => player.uid === account.cloudUid) + 1;
      if (rank > 0) updated = applyWeeklyPlacement(updated, rank, "players", previous.weekId);
    }
    const aiScores = WeeklyCompetition.aiScores({
      weeklyScore: previous.score,
      bestScore: account.bestScore,
      progress: 1,
      previousScores: previous.aiScores
    });
    const aiRank = aiScores.filter((score) => score > previous.score).length + 1;
    updated = {
      ...updated,
      weeklyCompetition: { ...previous, aiScores }
    };
    updated = applyWeeklyPlacement(updated, aiRank, "ai", previous.weekId);
    updated = { ...updated, settledWeeks: [...updated.settledWeeks, previous.weekId].slice(-8) };
    const newVaultItems = findAddedVaultItems(account.vaultItems, updated.vaultItems);
    persistAccount(updated);
    weeklyCompetitionRetryAt = 0;
    showToast(t("weeklyPrizesGranted"));
    for (const entry of newVaultItems) promptVaultAcquisition(entry.item, 1);
    return true;
  } catch (error) {
    weeklyCompetitionRetryAt = Date.now() + 60 * 1000;
    showToast(`${t("weeklyPrizeError")} ${error.message}`);
    return false;
  }
}

function currentWeekId(now = Date.now()) {
  return WeeklyCompetition.currentWindow(now instanceof Date ? now.getTime() : now).weekId;
}

function legacyCurrentWeekId(now = new Date()) {
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, "0")}-${String(monday.getDate()).padStart(2, "0")}`;
}

function rotateWeeklyCompetition(nextAccount, window = WeeklyCompetition.currentWindow()) {
  const weekId = window.weekId;
  if (nextAccount.weeklyCompetition.weekId === weekId) return nextAccount;
  const previous = nextAccount.weeklyCompetition;
  const history = previous.weekId
    ? [...nextAccount.weeklyHistory, {
      weekId: previous.weekId,
      score: previous.score,
      aiScores: previous.aiScores
    }].slice(-8)
    : nextAccount.weeklyHistory;
  return {
    ...nextAccount,
    weeklyHistory: history,
    weeklyCompetition: { weekId, score: 0, aiScores: [] }
  };
}

async function advanceWeeklyCompetition() {
  if (!account) return false;
  const currentWindow = WeeklyCompetition.currentWindow();
  if (Date.now() < currentWindow.startAt) return false;
  if (account.weeklyCompetition.weekId === currentWindow.weekId) return true;
  if (Date.now() < weeklyCompetitionRetryAt) return false;
  if (account.weeklyCompetition.weekId === legacyCurrentWeekId() &&
    account.weeklyCompetition.weekId !== currentWindow.weekId) {
    try {
      persistAccount({
        ...account,
        weeklyCompetition: { ...account.weeklyCompetition, weekId: currentWindow.weekId }
      });
      return true;
    } catch (error) {
      weeklyCompetitionRetryAt = Date.now() + 60 * 1000;
      showToast(`${t("weeklyPrizeError")} ${error.message}`);
      return false;
    }
  }
  if (weeklyCompetitionAdvancePromise) return weeklyCompetitionAdvancePromise;

  weeklyCompetitionAdvancePromise = (async () => {
    const previousWeekId = account.weeklyCompetition.weekId;
    if (!await settlePreviousWeek()) return false;
    if (!account) return false;
    const latestWindow = WeeklyCompetition.currentWindow();
    if (Date.now() < latestWindow.startAt) return false;
    const nextAccount = rotateWeeklyCompetition(account, latestWindow);
    if (nextAccount !== account) persistAccount(nextAccount);
    return !previousWeekId || account.settledWeeks.includes(previousWeekId) ||
      account.weeklyCompetition.weekId === latestWindow.weekId;
  })();
  try {
    return await weeklyCompetitionAdvancePromise;
  } catch (error) {
    weeklyCompetitionRetryAt = Date.now() + 60 * 1000;
    showToast(`${t("weeklyPrizeError")} ${error.message}`);
    return false;
  } finally {
    weeklyCompetitionAdvancePromise = null;
  }
}

function refreshAiCompetition() {
  if (!account || account.weeklyCompetition.weekId !== currentWeekId()) return;
  const window = WeeklyCompetition.windowForId(account.weeklyCompetition.weekId);
  if (!window) return;
  const now = Date.now();
  const progress = (now - window.startAt) / (window.endAt - window.startAt);
  const scores = WeeklyCompetition.aiScores({
    weeklyScore: account.weeklyCompetition.score,
    bestScore: account.bestScore,
    progress,
    previousScores: account.weeklyCompetition.aiScores
  });
  const previous = account.weeklyCompetition.aiScores;
  if (JSON.stringify(previous) !== JSON.stringify(scores)) {
    persistAccount({
      ...account,
      weeklyCompetition: { ...account.weeklyCompetition, aiScores: scores }
    });
  }
}

function getAiLeaderboardEntries(score = account?.weeklyCompetition.score || 0, savedAiScores = account?.weeklyCompetition.aiScores || []) {
  const aiScores = savedAiScores.length === 5
    ? savedAiScores
    : WeeklyCompetition.aiScores({
      weeklyScore: score,
      bestScore: account?.bestScore || 0,
      progress: 0,
      previousScores: savedAiScores
    });
  return [
    { username: account?.username || t("player"), bestScore: score, nameColor: account?.nameColor },
    ...Array.from({ length: 5 }, (_, index) => ({
      username: `${t("anonymousPlayer")} ${index + 1}`,
      bestScore: aiScores[index]
    }))
  ];
}

function updateWeeklyCompetitionClock() {
  const now = Date.now();
  const window = WeeklyCompetition.currentWindow(now);
  const startsNextRace = now < window.startAt;
  const remaining = Math.max(0, (startsNextRace ? window.startAt : window.endAt) - now);
  $("#weekly-competition-clock").textContent = t(
    startsNextRace ? "weeklyCompetitionStarts" : "weeklyCompetitionEnds"
  ).replace("{week}", String(window.weekNumber)).replace("{time}", formatDuration(remaining));
  if (!account || startsNextRace || account.weeklyCompetition.weekId === window.weekId) return;

  const previousWeekId = account.weeklyCompetition.weekId;
  void advanceWeeklyCompetition().then((advanced) => {
    if (advanced && account && account.weeklyCompetition.weekId !== previousWeekId &&
      !$("#screen-leaderboard").hidden && !weeklyLeaderboardRefreshPromise) {
      weeklyLeaderboardRefreshPromise = loadLeaderboard(activeLeaderboardScope)
        .finally(() => { weeklyLeaderboardRefreshPromise = null; });
    }
  });
}

const canvas = $("#game-canvas");
const context = canvas.getContext("2d");
if (!context) throw new Error("Não foi possível inicializar o canvas do jogo.");

const game = {
  running: false, overlayMode: null, animationId: 0, previousTime: 0, elapsed: 0,
  spawnElapsed: 0, shotElapsed: 0, score: 0, runStartingScore: 0, lives: 3, kills: 0, missionSeconds: 0,
  nextBossAt: BOSS_INTERVAL_SECONDS, shieldHp: 0, tripleShotUntil: 0, temporalDistortionUntil: 0,
  titanicUntil: 0, finalized: false, runMissionProgress: {},
  combo: 0, comboTimer: 0, x100Until: 0, nextArenaEventAt: ARENA_EVENT_INTERVAL_SECONDS,
  activeArenaEvent: null, arenaEventElapsed: 0, meteorSpawnElapsed: 0, meteors: [], arenaMines: [],
  activeModifiers: [], modifierOfferActive: false,
  reviveCost: 1, reviveOfferEndsAt: 0, reviveInvulnerabilityUntil: 0,
  eventId: null, eventArena: null, eventPhaseNumber: 0, yetiRunWon: false, yetiReplayNoRewards: false,
  yetiDifficultyIndex: 0, yetiEnemiesDefeated: 0, yetiSpawnElapsed: 0, christmasBellElapsed: 0,
  closeCall: null, closeCallWon: false, closeCallFailed: false, closeCallIntroRemaining: 0,
  closeCallRegenerationUntil: 0, closeCallRegenerationReadyAt: 0,
  lastBreathActive: false, lastBreathUsed: false, lastBreathRemaining: 0,
  invulnerableUntil: 0, initialShieldUntil: 0, extraLivesUntil: 0, passTokenElapsed: 0, diamondTokenElapsed: 0, passTokensCollected: 0,
  runStartingCoins: 0, runStartingPassLevel: 1, runStartingBestScore: 0, runSummary: null,
  trainingMode: false, trainingTargets: [], trainingHits: 0,
  specialAbilityReadyAt: 0, bossesDefeated: 0, iceFrozenUntil: 0, abilityFlashUntil: 0,
  player: { x: canvas.width / 2, y: canvas.height - 78 },
  bullets: [], enemies: [], enemyBullets: [], boss: null, damageCooldown: 0,
  powerUps: [], particles: [], stars: []
};
game.stars = Array.from({ length: 75 }, () => ({
  x: Math.random() * canvas.width, y: Math.random() * canvas.height, speed: 15 + Math.random() * 45
}));

function configureEventArena(event) {
  const stage = $("#screen-game .game-stage");
  if (!stage) return;
  const arena = event?.gameMode === "yeti-arena" ? event.arena : null;
  stage.classList.toggle("yeti-arena-active", Boolean(arena));
  stage.classList.toggle("close-call-arena-active", event?.gameMode === "close-call");
  for (const property of ["--arena-bg", "--arena-border", "--arena-secondary", "--arena-ship"]) {
    stage.style.removeProperty(property);
  }
  if (!arena) return;
  stage.style.setProperty("--arena-bg", arena.fundoHex);
  stage.style.setProperty("--arena-border", arena.corBorda);
  stage.style.setProperty("--arena-secondary", arena.corSecundaria);
  stage.style.setProperty("--arena-ship", arena.corNave);
}

function renderYetiEventHud() {
  const container = $("#yeti-event-stage");
  if (!container) return;
  const active = game.eventId === YETI_EVENT_ID;
  container.hidden = !active;
  if (!active) return;
  const event = eventData.events.find((entry) => entry.id === YETI_EVENT_ID);
  const phase = event?.phases[game.eventPhaseNumber - 1];
  if (!phase) return;
  const title = $("#yeti-event-stage-title");
  const count = $("#yeti-event-stage-count");
  if (game.yetiDifficultyIndex >= 3) {
    title.textContent = t("eventYetiStageBoss").replace("{phase}", String(game.eventPhaseNumber));
    count.textContent = t("eventYetiBossHealth")
      .replace("{health}", String(Math.max(0, Math.ceil(game.boss?.health ?? event.yeti.health))))
      .replace("{maximum}", String(event.yeti.health));
    return;
  }
  const difficultyKeys = [
    "eventYetiDifficultyEasy",
    "eventYetiDifficultyMedium",
    "eventYetiDifficultyHard"
  ];
  const difficulty = ["easy", "medium", "hard"][game.yetiDifficultyIndex];
  title.textContent = t("eventYetiStageHorde")
    .replace("{phase}", String(game.eventPhaseNumber))
    .replace("{difficulty}", t(difficultyKeys[game.yetiDifficultyIndex]));
  count.textContent = t("eventYetiEnemiesDefeated")
    .replace("{defeated}", String(game.yetiEnemiesDefeated))
    .replace("{target}", phase.hordes[difficulty].toLocaleString(language));
}

function closeCallEvent() {
  return eventData?.events.find((entry) => entry.id === CLOSE_CALL_EVENT_ID) || null;
}

function renderCloseCallChoices() {
  const closeCall = game.closeCall;
  const list = $("#close-call-choice-list");
  if (!closeCall || !list) return;
  const event = closeCallEvent();
  const options = event?.closeCall?.powerUps || CLOSE_CALL_POWER_UPS;
  list.replaceChildren(...options.map((type) => {
    const used = closeCall.usedPowerUps.includes(type);
    const restored = closeCall.restoredPowerUps.includes(type);
    const button = document.createElement("button");
    button.className = `small-button${used && !restored ? " close-call-used-powerup" : ""}`;
    button.type = "button";
    if (used && !restored) {
      button.dataset.closeCallRestore = type;
      button.disabled = !account?.admEnabled &&
        (account?.diamonds || 0) < CLOSE_CALL_RESTORE_COST_DIAMONDS;
      button.textContent = t("closeCallRestorePowerUp")
        .replace("{amount}", CLOSE_CALL_RESTORE_COST_DIAMONDS.toLocaleString(language));
      button.title = t(CLOSE_CALL_POWER_UP_NAMES[type]);
    } else {
      button.dataset.closeCallPowerUp = type;
      button.textContent = t(CLOSE_CALL_POWER_UP_NAMES[type]);
    }
    return button;
  }));
}

function renderCloseCallHud() {
  const active = game.eventId === CLOSE_CALL_EVENT_ID && game.closeCall;
  const hud = $("#close-call-stage-hud");
  const choice = $("#close-call-choice");
  const overlay = $("#last-breath-overlay");
  hud.hidden = !active;
  choice.hidden = !active || game.closeCall.phaseState !== "choice";
  overlay.hidden = !game.lastBreathActive;
  if (game.lastBreathActive) {
    overlay.style.opacity = String(0.25 + 0.45 *
      (game.lastBreathRemaining / lastBreathDurationSeconds()));
  }
  if (!active) return;
  const phase = closeCallEvent()?.phases[game.eventPhaseNumber - 1];
  if (!phase) return;
  const isChoosing = game.closeCall.phaseState === "choice";
  const seconds = isChoosing
    ? Math.max(0, Math.ceil(game.closeCall.choiceRemaining))
    : Math.max(0, Math.ceil(game.closeCall.segmentRemaining));
  $("#close-call-stage-title").textContent = t("closeCallSegment")
    .replace("{phase}", String(game.eventPhaseNumber))
    .replace("{segment}", String(game.closeCall.segment));
  $("#close-call-stage-time").textContent = isChoosing
    ? t("closeCallChoiceTimer").replace("{seconds}", String(seconds))
    : t("closeCallTimeLeft").replace("{seconds}", String(seconds));
  const progress = $("#close-call-stage-progress");
  progress.max = phase.segmentSeconds;
  progress.value = isChoosing ? 0 : game.closeCall.segmentRemaining;
  $("#close-call-stage-hint").textContent = game.closeCallIntroRemaining > 0
    ? t("closeCallIntro")
    : game.lastBreathActive ? t("lastBreathActive") : "";
  $("#close-call-choice-timer").textContent = t("closeCallChoiceTimer")
    .replace("{seconds}", String(Math.max(0, Math.ceil(game.closeCall.choiceRemaining))));
  if (isChoosing && game.closeCall.hudSecond !== seconds) renderCloseCallChoices();
  game.closeCall.hudSecond = seconds;
  renderGameProgressCard();
}

function startCloseCallSegment(segment) {
  const phase = closeCallEvent()?.phases[game.eventPhaseNumber - 1];
  if (!phase) return;
  game.closeCall.phaseState = "segment";
  game.closeCall.segment = segment;
  game.closeCall.segmentRemaining = phase.segmentSeconds;
  game.closeCall.choiceRemaining = 0;
  game.closeCall.hudSecond = -1;
  $("#close-call-choice").hidden = true;
  renderCloseCallHud();
}

function beginCloseCallChoice() {
  game.closeCall.phaseState = "choice";
  game.closeCall.segment = 2;
  game.closeCall.choiceRemaining = closeCallEvent().closeCall.choiceSeconds;
  game.closeCall.hudSecond = -1;
  game.bullets = [];
  $("#close-call-choice").hidden = false;
  renderCloseCallChoices();
  renderCloseCallHud();
}

function chooseCloseCallPowerUp(type) {
  const closeCall = game.closeCall;
  if (!closeCall || closeCall.phaseState !== "choice" ||
    !CLOSE_CALL_POWER_UPS.includes(type)) return;
  const used = closeCall.usedPowerUps.includes(type);
  const restored = closeCall.restoredPowerUps.includes(type);
  if (used && !restored) return;
  if (restored) {
    closeCall.restoredPowerUps = closeCall.restoredPowerUps.filter((entry) => entry !== type);
  } else {
    closeCall.usedPowerUps.push(type);
  }
  const phaseSeconds = closeCallEvent().phases[game.eventPhaseNumber - 1].segmentSeconds;
  const duration = type === "triple" ? Math.min(60, phaseSeconds) : phaseSeconds;
  if (type === "triple") game.tripleShotUntil = game.elapsed + duration;
  if (type === "shield") game.shieldHp = Math.max(game.shieldHp, CLOSE_CALL_SHIELD_HP);
  if (type === "regeneration") {
    game.closeCallRegenerationUntil = game.elapsed + duration;
    game.closeCallRegenerationReadyAt = game.elapsed;
  }
  if (type === "temporal-distortion") game.temporalDistortionUntil = game.elapsed + duration;
  if (type === "titanic") game.titanicUntil = game.elapsed + duration;
  showToast(t("closeCallPowerUpSelected").replace("{name}", t(CLOSE_CALL_POWER_UP_NAMES[type])));
  updatePowerupStatus();
  startCloseCallSegment(2);
}

function restoreCloseCallPowerUp(type) {
  const closeCall = game.closeCall;
  if (!account || !closeCall || closeCall.phaseState !== "choice" ||
    !CLOSE_CALL_POWER_UPS.includes(type) ||
    !closeCall.usedPowerUps.includes(type) ||
    closeCall.restoredPowerUps.includes(type)) return;
  if (!account.admEnabled && account.diamonds < CLOSE_CALL_RESTORE_COST_DIAMONDS) {
    showToast(t("closeCallRetryInsufficient")
      .replace("{amount}", CLOSE_CALL_RESTORE_COST_DIAMONDS.toLocaleString(language)));
    return;
  }
  openSpendConfirmation({
    title: t(CLOSE_CALL_POWER_UP_NAMES[type]),
    description: t("spendDescription"),
    currency: "diamonds",
    amount: CLOSE_CALL_RESTORE_COST_DIAMONDS,
    onConfirm: () => completeCloseCallPowerUpRestore(type)
  });
}

function completeCloseCallPowerUpRestore(type) {
  const closeCall = game.closeCall;
  if (!account || !closeCall || closeCall.phaseState !== "choice" ||
    !CLOSE_CALL_POWER_UPS.includes(type) ||
    !closeCall.usedPowerUps.includes(type) ||
    closeCall.restoredPowerUps.includes(type)) return false;
  if (!account.admEnabled && account.diamonds < CLOSE_CALL_RESTORE_COST_DIAMONDS) {
    showToast(t("closeCallRetryInsufficient")
      .replace("{amount}", CLOSE_CALL_RESTORE_COST_DIAMONDS.toLocaleString(language)));
    return false;
  }
  try {
    persistAccount({
      ...account,
      diamonds: account.admEnabled
        ? account.diamonds
        : account.diamonds - CLOSE_CALL_RESTORE_COST_DIAMONDS
    });
  } catch (error) {
    showToast(error.message);
    return false;
  }
  closeCall.restoredPowerUps.push(type);
  renderCloseCallChoices();
  return true;
}

function updateCloseCall(delta) {
  if (game.eventId !== CLOSE_CALL_EVENT_ID || !game.closeCall) return false;
  game.closeCallIntroRemaining = Math.max(0, game.closeCallIntroRemaining - delta);
  if (game.closeCall.phaseState === "choice") {
    game.closeCall.choiceRemaining = Math.max(0, game.closeCall.choiceRemaining - delta);
    if (game.closeCall.choiceRemaining <= 0) {
      showToast(t("closeCallNoPowerUps"));
      startCloseCallSegment(2);
    } else if (Math.ceil(game.closeCall.choiceRemaining) !== game.closeCall.hudSecond) {
      renderCloseCallHud();
    }
    return true;
  }
  game.closeCall.segmentRemaining = Math.max(0, game.closeCall.segmentRemaining - delta);
  if (Math.ceil(game.closeCall.segmentRemaining) !== game.closeCall.hudSecond) renderCloseCallHud();
  if (game.closeCall.segmentRemaining > 0) return false;
  if (game.closeCall.segment === 1) {
    beginCloseCallChoice();
    return true;
  }
  game.tripleShotUntil = game.elapsed;
  game.temporalDistortionUntil = game.elapsed;
  game.titanicUntil = game.elapsed;
  game.closeCallRegenerationUntil = 0;
  game.shieldHp = 0;
  if (game.eventPhaseNumber >= closeCallEvent().phases.length) {
    game.closeCallWon = true;
    showGameOverlay("over");
    return true;
  }
  game.eventPhaseNumber += 1;
  startCloseCallSegment(1);
  return false;
}

function isPlayableEvent(event) {
  return Boolean(event && ["standard", "christmas", "frost-tokens", "yeti-arena", "close-call"].includes(event.gameMode) &&
    (account?.adminMode || event.startsAt <= Date.now()) && event.endsAt > Date.now() &&
    (event.gameMode === "frost-tokens" || event.phases?.length));
}

function tutorialStorageKey() {
  return account?.id ? `${STORAGE_KEYS.tutorial}.${account.id}` : null;
}

function hasSeenTutorial() {
  const key = tutorialStorageKey();
  return key ? loadStored(key, false) === true : false;
}

function renderTutorialStep() {
  const step = TUTORIAL_STEPS[tutorialStep];
  $("#tutorial-step-icon").textContent = step.icon;
  $("#tutorial-step-heading").textContent = t(step.title);
  $("#tutorial-step-copy").textContent = t(step.description);
  $("#tutorial-step-count").textContent = t("tutorialStepCount")
    .replace("{current}", String(tutorialStep + 1))
    .replace("{total}", String(TUTORIAL_STEPS.length));
  $("#tutorial-progress").value = tutorialStep + 1;
  $("#tutorial-progress").setAttribute("aria-valuetext", $("#tutorial-step-count").textContent);
  $("#tutorial-previous").hidden = tutorialStep === 0;
  $("#tutorial-next").hidden = tutorialStep === TUTORIAL_STEPS.length - 1;
  $("#tutorial-finish").hidden = tutorialStep !== TUTORIAL_STEPS.length - 1;
  $("#tutorial-finish").textContent = t(tutorialContinuation ? "tutorialContinue" : "tutorialDone");
}

function openTutorial(onComplete = null) {
  if (!account) {
    requireAuthentication();
    return;
  }
  tutorialStep = 0;
  tutorialContinuation = onComplete;
  renderTutorialStep();
  $("#tutorial-dialog").showModal();
}

function completeTutorial() {
  const continuation = tutorialContinuation;
  const key = tutorialStorageKey();
  tutorialContinuation = null;
  if (key) saveStored(key, true);
  $("#tutorial-dialog").close();
  if (continuation) continuation();
}

function openStartingSkills(eventId = null) {
  if (!account) {
    requireAuthentication();
    return;
  }
  const selectedEvent = eventId ? eventData.events.find((event) => event.id === eventId) : null;
  if (eventId && !isPlayableEvent(selectedEvent)) {
    showToast(t("eventNotAvailable"));
    return;
  }
  if (selectedEvent?.gameMode === "close-call") {
    if (isEventCompleted(selectedEvent)) {
      showToast(t("closeCallCompleted"));
      return;
    }
    if (!account.adminMode && account.closeCallRetryAt > Date.now()) {
      showToast(t("closeCallRetryWait")
        .replace("{time}", formatDuration(account.closeCallRetryAt - Date.now()))
        .replace("{amount}", CLOSE_CALL_RETRY_COST_DIAMONDS.toLocaleString(language)));
      return;
    }
  }
  if (!hasSeenTutorial()) {
    openTutorial(() => openStartingSkills(eventId));
    return;
  }
  if (!hasAnyStartingAbilityCharges()) {
    pendingStartEventId = null;
    selectedStartingAbility = null;
    void startGame(eventId);
    return;
  }
  pendingStartEventId = eventId;
  selectedStartingAbility = null;
  showScreen("starting-skills");
}

function renderStartingSkills() {
  if (!account) return;
  const totalCharges = STARTING_ABILITIES.reduce((total, ability) =>
    total + account.battlePass.startingAbilityCharges[ability.id], account.battlePass.abilityCharges);
  $("#starting-skill-charge-status").textContent = t("startingSkillChargeStatus")
    .replace("{amount}", totalCharges.toLocaleString(language));
  $("#starting-skill-list").innerHTML = STARTING_ABILITIES.map((ability) => {
    const selected = selectedStartingAbility === ability.id;
    const availableCharges = account.battlePass.startingAbilityCharges[ability.id] + account.battlePass.abilityCharges;
    const available = availableCharges > 0;
    return `<button class="starting-skill-option" type="button" data-starting-ability="${ability.id}" aria-pressed="${selected}"${available ? "" : " disabled"}>
      <strong>${escapeHtml(t(ability.title))}</strong>
      <span>${escapeHtml(t(ability.description))}</span>
      <small>${escapeHtml(t("startingSkillChargeStatus").replace("{amount}", String(availableCharges)))}</small>
    </button>`;
  }).join("");
  $("#confirm-starting-skill").disabled = !selectedStartingAbility ||
    !hasStartingAbilityCharges(selectedStartingAbility);
}

function hasStartingAbilityCharges(abilityId) {
  return Boolean(account && STARTING_ABILITIES.some((ability) => ability.id === abilityId) &&
    (account.battlePass.startingAbilityCharges[abilityId] > 0 || account.battlePass.abilityCharges > 0));
}

function hasAnyStartingAbilityCharges() {
  return Boolean(account && (account.battlePass.abilityCharges > 0 ||
    STARTING_ABILITIES.some((ability) => account.battlePass.startingAbilityCharges[ability.id] > 0)));
}

function confirmStartingSkill() {
  if (!selectedStartingAbility || !hasStartingAbilityCharges(selectedStartingAbility)) {
    showToast(t("startingSkillNoCharges"));
    return;
  }
  const ability = STARTING_ABILITIES.find((entry) => entry.id === selectedStartingAbility);
  if (!ability) throw new Error(`Habilidade inicial inválida: ${selectedStartingAbility}.`);
  $("#starting-skill-confirm-copy").textContent = t("startingSkillConfirmation")
    .replace("{ability}", t(ability.title))
    .replace("{seconds}", String(ability.duration));
  $("#starting-skill-dialog").showModal();
}

async function startGame(eventId = null, startingAbilityId = null) {
  const startTrainingRun = trainingRunPending;
  trainingRunPending = false;
  const startRankedRun = rankedRunPending;
  rankedRunPending = false;
  if (isScheduledUpdateActive()) return;
  if (!account) {
    requireAuthentication();
    return;
  }
  const selectedEvent = eventId ? eventData.events.find((event) => event.id === eventId) : null;
  if (eventId && !isPlayableEvent(selectedEvent)) {
    showToast(t("eventNotAvailable"));
    return;
  }
  if (selectedEvent?.gameMode === "close-call") {
    if (isEventCompleted(selectedEvent)) {
      showToast(t("closeCallCompleted"));
      return;
    }
    if (!account.adminMode && account.closeCallRetryAt > Date.now()) {
      showToast(t("closeCallRetryWait")
        .replace("{time}", formatDuration(account.closeCallRetryAt - Date.now()))
        .replace("{amount}", CLOSE_CALL_RETRY_COST_DIAMONDS.toLocaleString(language)));
      return;
    }
  }
  if (!startTrainingRun && !isDevelopmentVersion() && !await advanceWeeklyCompetition()) return;
  const startingAbility = startingAbilityId
    ? STARTING_ABILITIES.find((ability) => ability.id === startingAbilityId)
    : null;
  const specialAbility = startTrainingRun ? null : selectedSpecialAbility();
  if (specialAbility?.id === "ice" && upgradeValue("hull") <= 4) {
    showToast(t("abilityNeedLives"));
    return;
  }
  if (startingAbilityId && (!startingAbility || !hasStartingAbilityCharges(startingAbilityId))) {
    showToast(t("startingSkillNoCharges"));
    return;
  }
  if (game.starting) return;
  if (startingAbility && !startTrainingRun) {
    try {
      const startingAbilityCharges = { ...account.battlePass.startingAbilityCharges };
      let abilityCharges = account.battlePass.abilityCharges;
      if (startingAbilityCharges[startingAbility.id] > 0) {
        startingAbilityCharges[startingAbility.id] -= 1;
      } else {
        if (abilityCharges <= 0) throw new Error(t("startingSkillNoCharges"));
        abilityCharges -= 1;
      }
      persistAccount({
        ...account,
        battlePass: {
          ...account.battlePass,
          abilityCharges,
          startingAbilityCharges
        }
      });
    } catch (error) {
      showToast(error.message);
      return;
    }
  }
  rankedRunActive = startRankedRun && !selectedEvent && rankedFeaturesEnabled() && Boolean(rankedLeagueData);
  game.starting = true;
  playSound("menu");
  showScreen("game");
  const fullscreenRequest = requestGameFullscreen().then(() => true, () => false);
  if (!await fullscreenRequest) showToast(t("fullscreenUnavailable"));
  cancelAnimationFrame(game.animationId);
  game.running = true;
  game.starting = false;
  game.overlayMode = null;
  game.previousTime = 0;
  game.elapsed = 0;
  game.spawnElapsed = 0;
  game.shotElapsed = 0;
  game.eventId = selectedEvent?.id || null;
  game.eventArena = selectedEvent?.arena || null;
  const completedYetiPhases = selectedEvent?.gameMode === "yeti-arena"
    ? account.eventPhaseProgress?.[selectedEvent.id] || 0
    : 0;
  const completedCloseCallPhases = selectedEvent?.gameMode === "close-call"
    ? boundedInteger(account.eventPhaseProgress?.[selectedEvent.id], selectedEvent.phases.length)
    : 0;
  game.yetiReplayNoRewards = Boolean(selectedEvent?.gameMode === "yeti-arena" &&
    completedYetiPhases >= selectedEvent.phases.length);
  game.eventPhaseNumber = selectedEvent?.gameMode === "yeti-arena"
    ? game.yetiReplayNoRewards ? 1 : completedYetiPhases + 1
    : selectedEvent?.gameMode === "close-call" ? completedCloseCallPhases + 1 : 0;
  game.closeCall = selectedEvent?.gameMode === "close-call"
    ? {
      phaseState: "segment",
      segment: 1,
      segmentRemaining: selectedEvent.phases[completedCloseCallPhases].segmentSeconds,
      choiceRemaining: 0,
      usedPowerUps: [],
      restoredPowerUps: [],
      hudSecond: -1
    }
    : null;
  game.closeCallIntroRemaining = selectedEvent?.gameMode === "close-call" ? 10 : 0;
  game.closeCallWon = false;
  game.closeCallFailed = false;
  game.closeCallRegenerationUntil = 0;
  game.closeCallRegenerationReadyAt = 0;
  game.lastBreathActive = false;
  game.lastBreathUsed = false;
  game.lastBreathRemaining = 0;
  game.yetiRunWon = false;
  game.yetiDifficultyIndex = 0;
  game.yetiEnemiesDefeated = 0;
  game.yetiSpawnElapsed = 0;
  game.christmasBellElapsed = 0;
  game.score = game.eventId &&
    !["yeti-arena", "close-call"].includes(selectedEvent?.gameMode)
    ? Math.min(account.eventProgress[game.eventId] || 0, MAX_GAME_SCORE, eventScoreLimit(selectedEvent))
    : 0;
  game.runStartingScore = game.score;
  game.passTokensCollected = 0;
  game.runStartingCoins = account.coins;
  game.runStartingPassLevel = account.battlePass.level;
  game.runStartingBestScore = account.bestScore;
  game.runSummary = null;
  game.combo = 0;
  game.comboTimer = 0;
  game.x100Until = startingAbility?.id === "x100" ? 60 : 0;
  game.nextArenaEventAt = ARENA_EVENT_INTERVAL_SECONDS;
  game.activeArenaEvent = null;
  game.arenaEventElapsed = 0;
  game.meteorSpawnElapsed = 0;
  game.meteors = [];
  game.arenaMines = [];
  game.activeModifiers = [];
  game.modifierOfferActive = false;
  offeredModifiers = [];
  clearInterval(modifierOfferInterval);
  modifierOfferInterval = null;
  game.reviveCost = 1;
  game.reviveOfferEndsAt = 0;
  game.reviveInvulnerabilityUntil = 0;
  if (reviveOfferTimer) clearInterval(reviveOfferTimer);
  reviveOfferTimer = null;
  const hullLives = upgradeValue("hull");
  const shipLivesBonus = selectedSkin("ship").livesBonus || 0;
  const specialLifePenalty = specialAbility?.id === "flame" ? 1 :
    specialAbility?.id === "ice" ? 4 : 0;
  game.lives = startTrainingRun
    ? 999
    : selectedEvent?.gameMode === "close-call"
      ? 1
      : hullLives + shipLivesBonus - specialLifePenalty + (startingAbility?.id === "extra-lives" ? 2 : 0);
  game.kills = 0;
  game.missionSeconds = 0;
  game.nextBossAt = BOSS_INTERVAL_SECONDS;
  game.bossesDefeated = 0;
  game.specialAbilityReadyAt = specialAbility?.id === "void" ? Infinity : (specialAbility?.duration || 0);
  game.iceFrozenUntil = 0;
  game.abilityFlashUntil = 0;
  game.shieldHp = 0;
  game.tripleShotUntil = startingAbility?.id === "triple" ? 30 : 0;
  game.temporalDistortionUntil = 0;
  game.titanicUntil = 0;
  game.invulnerableUntil = startingAbility?.id === "shield" ? 45 : 0;
  game.initialShieldUntil = startingAbility?.id === "shield" ? 45 : 0;
  game.extraLivesUntil = startingAbility?.id === "extra-lives" ? 120 : 0;
  game.passTokenElapsed = 0;
  game.diamondTokenElapsed = 0;
  game.damageCooldown = 0;
  game.finalized = false;
  game.runMissionProgress = {};
  game.trainingMode = startTrainingRun;
  game.trainingHits = 0;
  game.trainingTargets = startTrainingRun
    ? [0, 1, 2].map((index) => ({
      x: canvas.width * (0.25 + index * 0.25),
      baseX: canvas.width * (0.25 + index * 0.25),
      y: 145 + index * 82,
      baseY: 145 + index * 82,
      direction: index % 2 === 0 ? 1 : -1,
      speed: 36 + index * 12,
      phase: index * 1.8,
      flashUntil: 0
    }))
    : [];
  game.player.x = canvas.width / 2;
  game.player.y = canvas.height - 78;
  game.bullets = [];
  game.enemies = [];
  game.enemyBullets = [];
  game.boss = null;
  game.powerUps = [];
  game.particles = [];
  configureEventArena(selectedEvent);
  renderYetiEventHud();
  renderCloseCallHud();
  $("#boss-hud").hidden = true;
  $("#boss-alert").hidden = true;
  clearTimeout(bossAlertTimeout);
  gameProgressLeaderboardRequestId += 1;
  gameProgressLeaderboardEntries = null;
  gameProgressLeaderboardError = "";
  renderGameProgressCard();
  if (!game.eventId && !game.trainingMode && !rankedRunActive) {
    void loadGameProgressLeaderboard();
  }
  renderScore(false);
  renderLives();
  updatePowerupStatus();
  updateSpecialAbilityStatus();
  $("#game-overlay").hidden = true;
  $("#revive-offer").hidden = true;
  $("#training-controls").hidden = !game.trainingMode;
  $("#training-hit-counter").textContent = t("trainingHits").replace("{count}", "0");
  showScreen("game");
  drawGame();
  game.animationId = requestAnimationFrame(gameFrame);
  updateShipMotorAudio();
}

function updatePowerupStatus() {
  const status = [];
  const iceRemaining = Math.max(0, game.iceFrozenUntil - game.elapsed);
  if (iceRemaining > 0) {
    status.push(t("abilityFrozen").replace("{seconds}", String(Math.ceil(iceRemaining))));
  }
  if (game.shieldHp > 0) status.push(`${t("shieldActive")} ${game.shieldHp}/${MAX_SHIELD_HP} HP`);
  const shieldRemaining = Math.max(0, game.invulnerableUntil - game.elapsed);
  $("#shield-timer-display").hidden = shieldRemaining <= 0;
  $("#shield-timer-value").textContent = `${Math.ceil(shieldRemaining)}s`;
  if (shieldRemaining > 0) {
    status.push(t("abilityTimer").replace("{ability}", t("abilityShield")).replace("{seconds}", String(Math.ceil(shieldRemaining))));
  }
  const tripleRemaining = Math.max(0, game.tripleShotUntil - game.elapsed);
  if (tripleRemaining > 0) status.push(`${t("tripleShot")} ${Math.ceil(tripleRemaining)}s`);
  const distortionRemaining = Math.max(0, game.temporalDistortionUntil - game.elapsed);
  if (distortionRemaining > 0) {
    status.push(t("powerupStatusTimer")
      .replace("{name}", t("powerupTemporalDistortion"))
      .replace("{seconds}", String(Math.ceil(distortionRemaining))));
  }
  const titanicRemaining = Math.max(0, game.titanicUntil - game.elapsed);
  if (titanicRemaining > 0) {
    status.push(t("powerupStatusTimer")
      .replace("{name}", t("powerupTitanic"))
      .replace("{seconds}", String(Math.ceil(titanicRemaining))));
  }
  const extraLifeRemaining = Math.max(0, game.extraLivesUntil - game.elapsed);
  if (extraLifeRemaining > 0) {
    status.push(t("abilityTimer").replace("{ability}", t("abilityExtraLives")).replace("{seconds}", String(Math.ceil(extraLifeRemaining))));
  }
  const x100Remaining = Math.max(0, game.x100Until - game.elapsed);
  if (x100Remaining > 0) {
    status.push(t("abilityTimer")
      .replace("{ability}", t("abilityX100"))
      .replace("{seconds}", String(Math.ceil(x100Remaining))));
  }
  const reviveRemaining = Math.max(0, game.reviveInvulnerabilityUntil - game.elapsed);
  const reviveStatus = $("#revive-status");
  reviveStatus.hidden = reviveRemaining <= 0;
  if (reviveRemaining > 0) {
    reviveStatus.textContent = t("reviveInvulnerability")
      .replace("{seconds}", String(Math.ceil(reviveRemaining)));
  }
  if (game.lastBreathActive) {
    status.push(`${t("lastBreathActive")} · ${Math.ceil(game.lastBreathRemaining)}s`);
  }
  $("#powerup-status").textContent = status.join(" · ");
  renderCombo();
}

function renderReviveOffer() {
  const remaining = Math.max(0, Math.ceil((game.reviveOfferEndsAt - Date.now()) / 1000));
  $("#revive-countdown").textContent = t("reviveCountdown").replace("{seconds}", String(remaining));
  const reviveButton = $("#revive-pay-button");
  reviveButton.textContent = t("revivePay").replace("{amount}", game.reviveCost.toLocaleString(language));
  reviveButton.disabled = !account || account.diamonds < game.reviveCost;
  if (remaining <= 0) cancelReviveOffer();
}

function showReviveOffer() {
  if (game.reviveOfferEndsAt > Date.now()) return;
  stopShipMotorAudio();
  game.running = false;
  game.overlayMode = "revive";
  game.reviveOfferEndsAt = Date.now() + 10_000;
  $("#game-overlay").hidden = false;
  $("#game-overlay-title").textContent = t("reviveTitle");
  $("#game-overlay-copy").textContent = t("reviveCopy");
  $("#revive-offer").hidden = false;
  $("#run-summary").hidden = true;
  $("#pause-missions-wrap").hidden = true;
  $("#resume-button").hidden = true;
  $("#restart-button").hidden = true;
  $("#give-up-button").hidden = true;
  $("#game-menu-button").hidden = true;
  $("#pause-settings-button").hidden = true;
  renderReviveOffer();
  if (reviveOfferTimer) clearInterval(reviveOfferTimer);
  reviveOfferTimer = setInterval(renderReviveOffer, 250);
  updateSpecialAbilityStatus();
  cancelAnimationFrame(game.animationId);
}

function cancelReviveOffer() {
  if (!game.reviveOfferEndsAt) return;
  if (reviveOfferTimer) clearInterval(reviveOfferTimer);
  reviveOfferTimer = null;
  game.reviveOfferEndsAt = 0;
  showGameOverlay("over");
}

function purchaseRevive() {
  if (!account || !game.reviveOfferEndsAt || game.reviveOfferEndsAt <= Date.now()) {
    cancelReviveOffer();
    return;
  }
  if (account.diamonds < game.reviveCost) {
    showToast(t("reviveInsufficientDiamonds"));
    return;
  }
  openSpendConfirmation({
    title: t("reviveTitle"),
    description: t("spendDescription"),
    currency: "diamonds",
    amount: game.reviveCost,
    onConfirm: completePurchaseRevive
  });
}

function completePurchaseRevive() {
  if (!account || !game.reviveOfferEndsAt || game.reviveOfferEndsAt <= Date.now()) {
    cancelReviveOffer();
    return false;
  }
  if (account.diamonds < game.reviveCost) {
    showToast(t("reviveInsufficientDiamonds"));
    return false;
  }
  try {
    persistAccount({ ...account, diamonds: account.diamonds - game.reviveCost });
  } catch (error) {
    showToast(error.message);
    return false;
  }
  if (reviveOfferTimer) clearInterval(reviveOfferTimer);
  reviveOfferTimer = null;
  game.reviveOfferEndsAt = 0;
  game.reviveCost = Math.min(MAX_CURRENCY_BALANCE, game.reviveCost * 2);
  game.lives = 1;
  game.damageCooldown = 0;
  game.reviveInvulnerabilityUntil = game.elapsed + 15;
  game.invulnerableUntil = Math.max(game.invulnerableUntil, game.reviveInvulnerabilityUntil);
  game.overlayMode = null;
  game.running = true;
  game.previousTime = 0;
  $("#game-overlay").hidden = true;
  $("#revive-offer").hidden = true;
  renderLives();
  updatePowerupStatus();
  updateShipMotorAudio();
  game.animationId = requestAnimationFrame(gameFrame);
  return true;
}

function showGameOverlay(mode) {
  if (mode === "over" && game.lives > 0) playSound("hit");
  game.overlayMode = mode;
  const overlay = $("#game-overlay");
  overlay.hidden = false;
  $("#game-overlay-title").textContent = mode === "paused" ? t("paused") : t("runSummaryTitle");
  $("#game-overlay-copy").textContent = mode === "paused"
    ? t("pausedCopy")
    : "";
  $("#revive-offer").hidden = true;
  $("#close-call-retry-panel").hidden = true;
  $("#modifier-offer").hidden = true;
  $("#overlay-actions").hidden = false;
  game.modifierOfferActive = false;
  clearInterval(modifierOfferInterval);
  modifierOfferInterval = null;
  offeredModifiers = [];
  $("#resume-button").hidden = mode !== "paused";
  $("#restart-button").hidden = mode !== "over";
  $("#give-up-button").hidden = mode !== "paused";
  $("#game-menu-button").hidden = mode !== "over";
  $("#pause-missions-wrap").hidden = mode !== "paused";
  $("#run-summary").hidden = mode !== "over";
  if (mode === "paused") renderPauseMissions();
  $("#pause-settings-button").hidden = mode !== "paused";
  if (mode === "over" && !game.finalized) finishRun();
  if (mode === "over") {
    renderRunSummary(game.runSummary);
    $("#game-menu-button").textContent = t(pendingMissionVaultNavigation ? "openVault" : "mainMenu");
    renderCloseCallRetryStatus();
  }
  game.running = false;
  stopShipMotorAudio();
  updateSpecialAbilityStatus();
  cancelAnimationFrame(game.animationId);
}

function togglePause() {
  if (game.overlayMode === "paused") {
    game.overlayMode = null;
    game.running = true;
    game.previousTime = 0;
    $("#game-overlay").hidden = true;
    $("#pause-missions-wrap").hidden = true;
    updateSpecialAbilityStatus();
    updateShipMotorAudio();
    game.animationId = requestAnimationFrame(gameFrame);
  } else if (game.running) {
    showGameOverlay("paused");
  }
}

function finishRun() {
  if (game.finalized) return;
  game.finalized = true;
  renderGameProgressCard();
  const isRankedRun = rankedRunActive && rankedFeaturesEnabled();
  rankedRunActive = false;
  if (game.trainingMode) {
    game.running = false;
    game.trainingMode = false;
    game.trainingTargets = [];
    $("#training-controls").hidden = true;
    $("#game-overlay").hidden = true;
    showScreen("home");
    return;
  }
  const score = game.score;
  const event = game.eventId
    ? eventData.events.find((entry) => entry.id === game.eventId)
    : null;
  const eventWasCompleted = isEventCompleted(event, account);
  const standardRules = !event || event.gameMode !== "christmas";
  const yetiEvent = event?.gameMode === "yeti-arena";
  const closeCallEventRun = event?.gameMode === "close-call";
  const earnedScore = game.eventId ? Math.max(0, score - game.runStartingScore) : score;
  const ticketsBeforeRun = account.giantRouletteTickets || 0;
  const runProgress = { ...game.runMissionProgress };
  let updatedAccount = account;
  let rankedTrophyChange = 0;
  let rankedTrophyTotal = account.rankedLeague?.trophies || 0;
  let rankedMissionCount = 0;
  let rankedMissionCoins = 0;
  let yetiPhaseCompleted = false;
  let yetiDiamondsGranted = 0;
  let yetiFinalRewardGranted = false;
  try {
    if (yetiEvent) {
      if (game.yetiRunWon) {
        const phaseResult = completeYetiEventPhase(account, event, game.eventPhaseNumber);
        updatedAccount = phaseResult.account;
        yetiPhaseCompleted = phaseResult.completed;
        yetiDiamondsGranted = phaseResult.diamondsGranted;
        yetiFinalRewardGranted = phaseResult.completed &&
          game.eventPhaseNumber === event.phases.length;
      }
      updatedAccount = {
        ...updatedAccount,
        eventProgress: {
          ...updatedAccount.eventProgress,
          [event.id]: Math.min(MAX_GAME_SCORE, (updatedAccount.eventProgress?.[event.id] || 0) + earnedScore)
        }
      };
    } else if (closeCallEventRun) {
      if (game.closeCallWon) {
        updatedAccount = {
          ...updatedAccount,
          eventPhaseProgress: {
            ...updatedAccount.eventPhaseProgress,
            [event.id]: event.phases.length
          },
          closeCallRetryAt: 0
        };
        updatedAccount = recordBadge(updatedAccount, event.completionReward.badgeId);
      } else if (game.closeCallFailed) {
        updatedAccount = {
          ...updatedAccount,
          eventPhaseProgress: {
            ...updatedAccount.eventPhaseProgress,
            [event.id]: Math.max(
              boundedInteger(updatedAccount.eventPhaseProgress?.[event.id], event.phases.length),
              Math.max(0, game.eventPhaseNumber - 1)
            )
          },
          closeCallRetryAt: Date.now() + event.closeCall.retryCooldownMs
        };
      }
    } else {
      updatedAccount = game.eventId
        ? applyEventMilestoneRewards(account, game.eventId, score)
        : account;
    }
    if (isRankedRun && rankedLeagueData) {
      const rankedResult = NeonLeague.recordRun(updatedAccount.rankedLeague, score, Date.now(), getRankedConfig());
      const rewards = grantRankedDivisionRewards(updatedAccount, rankedResult.progress);
      updatedAccount = { ...rewards.account, rankedLeague: rewards.progress };
      rankedTrophyChange = rankedResult.trophyChange;
      rankedTrophyTotal = rankedResult.progress.trophies;
      if (rankedResult.placement) showToast(`${rankedResult.placement}º · ${rankedResult.trophyChange >= 0 ? "+" : ""}${rankedResult.trophyChange} 🏆`);
      if (rewards.count) showToast(t("rankedRewardsEarned").replace("{count}", String(rewards.count)));
      if (!isDevelopmentVersion()) {
        const missionRewards = progressRankedWeeklyMissions(updatedAccount, score);
        updatedAccount = missionRewards.account;
        rankedMissionCount = missionRewards.completedCount;
        rankedMissionCoins = missionRewards.coinsEarned;
      }
    }
    if (standardRules) {
      const currentWeek = rotateWeeklyCompetition(updatedAccount);
      updatedAccount = {
        ...currentWeek,
        coins: Math.min(
          MAX_CURRENCY_BALANCE,
          updatedAccount.coins + coinsForScore(earnedScore) * runCoinMultiplier()
        ),
        bestScore: Math.max(updatedAccount.bestScore || 0, score),
        weeklyCompetition: {
          ...currentWeek.weeklyCompetition,
          score: Math.max(currentWeek.weeklyCompetition.score, score)
        }
      };
    }
    const dailyChallenge = recordDailyScoreChallenge(updatedAccount, earnedScore);
    updatedAccount = dailyChallenge.account;
    persistAccount(updatedAccount);
    if (!eventWasCompleted && isEventCompleted(event, updatedAccount)) {
      showToast(t("eventCompleted"));
    }
    renderDailyScoreChallenge();
    if (yetiPhaseCompleted) {
      showToast(t("eventYetiPhaseCompleted").replace("{phase}", String(game.eventPhaseNumber)));
    }
    const earnedTickets = account.giantRouletteTickets - ticketsBeforeRun;
    if (earnedTickets > 0) {
      showToast(t("eventTicketReward").replace(
        "{amount}",
        earnedTickets.toLocaleString(language)
      ));
    }
    if (closeCallEventRun && game.closeCallWon) showToast(t("closeCallCompleted"));
    if (yetiFinalRewardGranted) {
      showToast(t("eventYetiRewardGranted").replace(
        "{amount}",
        yetiDiamondsGranted.toLocaleString(language)
      ));
    }
    if (rankedMissionCount) {
      showToast(t("rankedMissionsRewarded")
        .replace("{count}", String(rankedMissionCount))
        .replace("{amount}", rankedMissionCoins.toLocaleString(language)));
      renderRankedWeeklyMissions();
    }
    if (dailyChallenge.completed) showToast(t("dailyScoreComplete"));
    if (standardRules && !isDevelopmentVersion()) {
      refreshAiCompetition();
      commitRunProgress(runProgress);
    }
  } catch (error) {
    showToast(`${t("gameFinishError")} ${error.message}`);
  }
  const finalAccount = account;
  const eventTotal = event
    ? Math.max(finalAccount.eventProgress?.[event.id] || 0, score)
    : 0;
  const eventTargets = event?.phases?.flatMap((phase) => phase.scoreTargets || []) || [];
  const eventPhase = yetiEvent
    ? event.phases.find((phase) => phase.number === game.eventPhaseNumber)
    : event?.phases?.find((phase) =>
      timestamp(phase.startsAt) <= Date.now() && timestamp(phase.endsAt) >= Date.now()) ||
      event?.phases?.find((phase) => {
        const targets = phase.scoreTargets || [];
        return targets.length && eventTotal < targets.at(-1);
      }) ||
      event?.phases?.at(-1);
  game.runSummary = {
    score: earnedScore,
    bestScore: standardRules ? finalAccount.bestScore : 0,
    coinsEarned: Math.max(0, finalAccount.coins - game.runStartingCoins),
    passTokens: game.passTokensCollected,
    passLevelStart: game.runStartingPassLevel,
    passLevelEnd: finalAccount.battlePass.level,
    ranked: isRankedRun,
    trophyChange: rankedTrophyChange,
    trophyTotal: rankedTrophyTotal,
    event: event?.phases?.length ? {
      name: localizedText(event.title) || event.id,
      points: earnedScore,
      total: eventTotal,
      phasesCompleted: finalAccount.eventPhaseProgress?.[event.id] || 0,
      phaseCount: yetiEvent || closeCallEventRun ? event.phases.length : 0,
      phaseNumber: eventPhase?.number || 0,
      phaseTotal: event.phases.length,
      phaseTargetsCompleted: eventPhase?.scoreTargets?.filter((target) => target <= eventTotal).length || 0,
      phaseTargetCount: eventPhase?.scoreTargets?.length || 0,
      phaseWon: yetiEvent ? game.yetiRunWon : closeCallEventRun && game.closeCallWon,
      finalRewardGranted: yetiEvent ? yetiFinalRewardGranted : closeCallEventRun && game.closeCallWon,
      diamondsGranted: yetiDiamondsGranted,
      replayNoRewards: yetiEvent && game.yetiReplayNoRewards,
      milestonesCompleted: eventTargets.filter((target) =>
        target > game.runStartingScore && target <= eventTotal).length,
      milestoneCount: eventTargets.length
    } : null
  };
}

function renderRunSummary(summary) {
  const section = $("#run-summary");
  if (!section) return;
  if (!summary) {
    section.hidden = true;
    section.replaceChildren();
    return;
  }
  const grid = document.createElement("div");
  grid.className = "run-summary-grid";
  const addMetric = (label, value, className = "") => {
    const metric = document.createElement("div");
    metric.className = `run-summary-metric${className ? ` ${className}` : ""}`;
    const title = document.createElement("span");
    title.textContent = label;
    const result = document.createElement("strong");
    result.textContent = value;
    metric.append(title, result);
    grid.append(metric);
  };
  const score = summary.score.toLocaleString(language);
  addMetric(t("runSummaryScore"), `= ${score}`, "is-primary");
  if (summary.ranked) {
    addMetric(t("runSummaryTrophies"), `+${summary.trophyChange} 🏆`);
    addMetric(t("runSummaryTrophyTotal"), `${summary.trophyTotal.toLocaleString(language)} 🏆`);
  }
  addMetric(t("runSummaryCoins"), `+${summary.coinsEarned.toLocaleString(language)} N`);
  addMetric(t("runSummaryPassTokens"), `+${summary.passTokens} ◈`);
  const passLevel = summary.passLevelStart === summary.passLevelEnd
    ? String(summary.passLevelEnd)
    : `${summary.passLevelStart} → ${summary.passLevelEnd}`;
  addMetric(t("runSummaryPassLevel"), passLevel);
  if (summary.bestScore) {
    addMetric(t("runSummaryRecord"), summary.bestScore.toLocaleString(language));
  }
  section.replaceChildren(grid);
  if (summary.event) {
    const eventSection = document.createElement("div");
    eventSection.className = "run-summary-event";
    const eventTitle = document.createElement("h3");
    eventTitle.textContent = `${t("runSummaryEvent")} · ${summary.event.name}`;
    const eventPoints = document.createElement("p");
    eventPoints.textContent = `${t("runSummaryEventPoints")}: +${summary.event.points.toLocaleString(language)}`;
    const eventTotal = document.createElement("p");
    eventTotal.textContent = `${t("runSummaryEventTotal")}: ${summary.event.total.toLocaleString(language)}`;
    eventSection.append(eventTitle, eventPoints, eventTotal);
    if (summary.event.phaseNumber) {
      const phase = document.createElement("p");
      phase.textContent = t("runSummaryEventPhase")
        .replace("{phase}", String(summary.event.phaseNumber))
        .replace("{total}", String(summary.event.phaseTotal));
      eventSection.append(phase);
      if (summary.event.phaseTargetCount) {
        const targets = document.createElement("p");
        targets.textContent = t("runSummaryEventPhaseTargets")
          .replace("{completed}", String(summary.event.phaseTargetsCompleted))
          .replace("{total}", String(summary.event.phaseTargetCount));
        eventSection.append(targets);
      }
    }
    if (summary.event.phaseCount) {
      const progress = document.createElement("p");
      progress.textContent = t("eventYetiPhaseProgress")
        .replace("{completed}", String(summary.event.phasesCompleted))
        .replace("{total}", String(summary.event.phaseCount));
      const result = document.createElement("p");
      result.textContent = t(summary.event.phaseWon ? "eventYetiPhaseWon" : "eventYetiPhaseLost");
      eventSection.append(progress, result);
      if (summary.event.finalRewardGranted) {
        const reward = document.createElement("p");
        reward.textContent = t("eventYetiRewardGranted")
          .replace("{amount}", summary.event.diamondsGranted.toLocaleString(language));
        eventSection.append(reward);
      }
      if (summary.event.replayNoRewards) {
        const replayNotice = document.createElement("p");
        replayNotice.textContent = t("eventYetiCompletedNoRewards");
        eventSection.append(replayNotice);
      }
    } else if (summary.event.milestoneCount) {
      const milestones = document.createElement("p");
      milestones.textContent = `${t("runSummaryEventMilestones")}: ${t("runSummaryEventMilestonesValue")
        .replace("{completed}", String(summary.event.milestonesCompleted))
        .replace("{total}", String(summary.event.milestoneCount))}`;
      eventSection.append(milestones);
    }
    section.append(eventSection);
  }
  section.hidden = false;
}

function gameUsesStandardRules() {
  const event = game.eventId
    ? eventData.events.find((entry) => entry.id === game.eventId)
    : null;
  return !event || event.gameMode !== "christmas";
}

function abandonRun() {
  rankedRunActive = false;
  const trainingRun = game.trainingMode;
  game.trainingMode = false;
  game.trainingTargets = [];
  const eventId = game.eventId;
  const eventRun = Boolean(eventId);
  if (game.eventId && !game.finalized) {
    try {
      persistAccount(applyEventMilestoneRewards(account, game.eventId, game.score));
    } catch (error) {
      showToast(`${t("gameFinishError")} ${error.message}`);
    }
  }
  game.running = false;
  game.overlayMode = null;
  game.finalized = true;
  game.runMissionProgress = {};
  cancelAnimationFrame(game.animationId);
  $("#game-overlay").hidden = true;
  $("#training-controls").hidden = true;
  $("#settings-return-to-game").hidden = true;
  $("#settings-back-button").hidden = false;
  if (eventRun) showEvent(eventId, true);
  else showScreen("home");
  showToast(t(trainingRun ? "trainingMode" : eventRun ? "eventProgressSaved" : "abandoned"));
}

function gameFrame(timestamp) {
  if (!game.running) return;
  const delta = game.previousTime ? Math.min((timestamp - game.previousTime) / 1000, 0.05) : 0;
  game.previousTime = timestamp;
  game.elapsed += delta;
  updateGame(delta);
  if (!game.running) return;
  updatePowerupStatus();
  updateSpecialAbilityStatus();
  drawGame();
  game.animationId = requestAnimationFrame(gameFrame);
}

function updateBoss(delta) {
  const boss = game.boss;
  if (!boss) return;
  if (game.iceFrozenUntil > game.elapsed) {
    renderBossHud();
    return;
  }
  boss.motionElapsed = (boss.motionElapsed || 0) + delta;
  if (boss.phase === "arriving") {
    boss.y = Math.min(boss.targetY, boss.y + 92 * delta);
    if (boss.y >= boss.targetY) {
      if (boss.eventBoss) {
        boss.phase = "vulnerable";
        renderBossHud();
      } else if (boss.id === "hexagon") {
        createBossGuardians();
      } else {
        boss.phase = "vulnerable";
        renderBossHud();
      }
    }
  }
  if (boss.phase === "guarded" && boss.guards.length === 0) {
    boss.phase = "vulnerable";
    renderBossHud();
  }
  boss.guards.forEach((guardian) => {
    guardian.x = boss.x + guardian.offsetX + Math.sin(boss.motionElapsed * 1.8 + guardian.phase) * 13;
    guardian.y = boss.y + guardian.offsetY + Math.sin(boss.motionElapsed * 1.1 + guardian.phase) * 7;
  });
  if (boss.yeti) {
    updateYetiBoss(boss, delta);
    renderBossHud();
    return;
  }
  if (boss.phase !== "arriving") {
    boss.shotElapsed += delta;
    const fireTelegraphedAttack = (telegraph) => {
      const { x: startX, y: startY, angle } = telegraph;
      const balance = balanceNeon01Config();
      const cycleIndex = (boss.balanceShotIndex || 0) % balance.homingCycle;
      const homing = cycleIndex < balance.homingCount;
      boss.balanceShotIndex = (boss.balanceShotIndex || 0) + 1;
      const fireShot = (shotAngle, speed, shape) => {
        game.enemyBullets.push({
          x: startX,
          y: startY,
          vx: Math.cos(shotAngle) * speed * BOSS_PROJECTILE_SPEED_MULTIPLIER,
          vy: Math.sin(shotAngle) * speed * BOSS_PROJECTILE_SPEED_MULTIPLIER,
          color: boss.color,
          shape,
          damage: 3 + (homing ? balance.bossExtraDamage : 0),
          shieldDamage: 2 + (homing ? balance.bossExtraDamage : 0),
          homing,
          homingRate: homing ? 5.5 : 0
        });
      };
      if (boss.attack === "spread") {
        for (const spread of [-0.2, 0, 0.2]) fireShot(angle + spread, 185, "orb");
      } else if (boss.attack === "aimed") {
        for (const spread of [-0.12, 0, 0.12]) fireShot(angle + spread, 220, "orb");
      } else if (boss.attack === "fan") {
        for (const spread of [-0.32, -0.1, 0.1, 0.32]) fireShot(angle + spread, 165, "diamond");
      } else if (boss.attack === "radial") {
        for (let index = 0; index < 4; index++) {
          fireShot(index * Math.PI / 2 + (boss.motionElapsed || game.elapsed) * 0.12, 145, "square");
        }
      } else if (boss.attack === "explosive") {
        for (const spread of [-0.1, 0, 0.1]) fireShot(angle + spread, 175, "explosive");
      }
    };
    if (boss.telegraph) {
      boss.telegraph.remaining = Math.max(0, boss.telegraph.remaining - delta);
      if (boss.telegraph.remaining <= 0) {
        fireTelegraphedAttack(boss.telegraph);
        boss.telegraph = null;
      }
    } else {
      if (boss.shotElapsed >= boss.attackInterval) {
        boss.shotElapsed %= boss.attackInterval;
        const x = boss.x;
        const y = boss.y + 35;
        boss.telegraph = {
          x,
          y,
          angle: Math.atan2(game.player.y - y, game.player.x - x),
          attack: boss.attack,
          duration: BOSS_TELEGRAPH_SECONDS,
          remaining: BOSS_TELEGRAPH_SECONDS
        };
      }
    }
  }
  renderBossHud();
}

function updateGameParticles(delta) {
  const maximum = settings.quality === "high" ? 140 : settings.quality === "medium" ? 45 : 0;
  let active = 0;
  for (const particle of game.particles) {
    particle.x += particle.vx * delta;
    particle.y += particle.vy * delta;
    particle.life -= delta;
    if (particle.life > 0) game.particles[active++] = particle;
  }
  game.particles.length = active;
  if (active > maximum) {
    const excess = active - maximum;
    game.particles.copyWithin(0, excess);
    game.particles.length = maximum;
  }
}

function updateKamikaze(enemy, delta) {
  if (enemy.state === "exploding") {
    enemy.explosionRemaining = Math.max(0, enemy.explosionRemaining - delta);
    return;
  }
  if (enemy.state === "arming") {
    enemy.fuseRemaining -= delta;
    if (enemy.fuseRemaining <= 0) {
      enemy.state = "exploding";
      enemy.explosionRemaining = KAMIKAZE_EXPLOSION_SECONDS;
    }
    return;
  }

  const deltaX = game.player.x - enemy.x;
  const deltaY = game.player.y - enemy.y;
  const distance = Math.hypot(deltaX, deltaY);
  if (distance > 0) {
    enemy.x += deltaX / distance * enemy.speed * delta;
    enemy.y += deltaY / distance * enemy.speed * delta;
  }
  if (Math.hypot(game.player.x - enemy.x, game.player.y - enemy.y) <= KAMIKAZE_BLAST_RADIUS) {
    enemy.state = "arming";
    enemy.fuseRemaining = enemy.fuseDuration ?? KAMIKAZE_FUSE_SECONDS;
  }
}

function detonateKamikaze(enemy) {
  if (enemy.detonated) return;
  enemy.detonated = true;
  if (Math.hypot(game.player.x - enemy.x, game.player.y - enemy.y) <= KAMIKAZE_BLAST_RADIUS) {
    const guardLevel = modifierStacks("kamikaze-guard");
    const extraDamage = balanceNeon01Config().kamikazeExtra;
    const baseDamage = enemy.launchedByYeti ? 3 : 6;
    const baseShieldDamage = enemy.launchedByYeti ? 2 : 4;
    const totalDamage = Math.max(0.25, baseDamage + extraDamage - guardLevel);
    const totalShieldDamage = Math.max(0.25, baseShieldDamage + extraDamage - guardLevel);
    damagePlayer(
      totalDamage,
      { shieldDamage: totalShieldDamage }
    );
  }
  burst(enemy.x, enemy.y, "#ff8c28");
}

function startRandomArenaEvent() {
  const type = ARENA_EVENT_TYPES[Math.floor(Math.random() * ARENA_EVENT_TYPES.length)];
  game.activeArenaEvent = {
    type,
    remaining: ARENA_EVENT_DURATION_SECONDS,
    x: type === "energy" ? 24 : type === "laser-sweep" ? 14 : 0,
    direction: 1,
    width: 58,
    displayedSeconds: 0,
    warningRemaining: type === "laser-sweep" ? 0.8 : 0,
    hazardSpawnElapsed: 0,
    hitCooldown: 0
  };
  if (type === "gravity-well") {
    game.activeArenaEvent.x = canvas.width * (0.25 + Math.random() * 0.5);
    game.activeArenaEvent.y = canvas.height * 0.66;
  } else if (type === "supply-drop") {
    game.powerUps.push(
      { x: canvas.width * 0.35, y: -16, speed: 105, type: "shield" },
      { x: canvas.width * 0.65, y: -16, speed: 105, type: "triple" }
    );
  } else if (type === "combo-surge" && game.combo > 0) {
    game.comboTimer = Math.min(game.comboTimer + 2, comboTimeoutDuration());
    renderCombo();
  }
  game.arenaMines = [];
  game.arenaEventElapsed = 0;
  game.meteorSpawnElapsed = 0;
  showToast(t(ARENA_EVENT_LABEL_KEYS[type]));
  renderArenaEventHud();
}

function renderArenaEventHud() {
  const hud = $("#arena-event-hud");
  if (!hud) return;
  const activeEvent = game.activeArenaEvent;
  hud.hidden = !activeEvent;
  if (!activeEvent) return;
  const seconds = Math.ceil(activeEvent.remaining);
  if (activeEvent.displayedSeconds === seconds) return;
  activeEvent.displayedSeconds = seconds;
  $("#arena-event-label").textContent = t(ARENA_EVENT_LABEL_KEYS[activeEvent.type]);
  $("#arena-event-time").textContent = `${seconds}s`;
}

function updateArenaEvents(delta) {
  if (game.trainingMode || game.eventId) return;
  if (!game.activeArenaEvent && game.elapsed >= game.nextArenaEventAt) {
    game.nextArenaEventAt += ARENA_EVENT_INTERVAL_SECONDS;
    startRandomArenaEvent();
  }
  const activeEvent = game.activeArenaEvent;
  if (activeEvent) {
    activeEvent.remaining = Math.max(0, activeEvent.remaining - delta);
    activeEvent.hitCooldown = Math.max(0, activeEvent.hitCooldown - delta);
    if (activeEvent.type === "asteroids") {
      game.meteorSpawnElapsed += delta;
      while (game.meteorSpawnElapsed >= 0.35) {
        game.meteorSpawnElapsed -= 0.35;
        game.meteors.push({
          x: 14 + Math.random() * (canvas.width - 28),
          y: -18,
          vx: (Math.random() - 0.5) * 55,
          vy: 150 + Math.random() * 100,
          radius: 8 + Math.random() * 7,
          rotation: Math.random() * Math.PI
        });
      }
    } else if (activeEvent.type === "energy") {
      activeEvent.x += activeEvent.direction * 52 * delta;
      if (activeEvent.x <= 14 || activeEvent.x + activeEvent.width >= canvas.width - 14) {
        activeEvent.direction *= -1;
        activeEvent.x = clamp(activeEvent.x, 14, canvas.width - activeEvent.width - 14);
      }
      const zoneTop = 118;
      const zoneBottom = canvas.height - 70;
      if (game.player.y + 13 >= zoneTop && game.player.y - 13 <= zoneBottom &&
        game.player.x + 13 >= activeEvent.x && game.player.x - 13 <= activeEvent.x + activeEvent.width) {
        damagePlayer(4, { shieldDamage: 3 });
      }
    } else if (activeEvent.type === "minefield") {
      activeEvent.hazardSpawnElapsed += delta;
      while (activeEvent.hazardSpawnElapsed >= 1.2) {
        activeEvent.hazardSpawnElapsed -= 1.2;
        game.arenaMines.push({
          x: 24 + Math.random() * (canvas.width - 48),
          y: 145 + Math.random() * (canvas.height - 260),
          fuseRemaining: 1.25,
          explosionRemaining: 0
        });
      }
    } else if (activeEvent.type === "laser-sweep") {
      activeEvent.warningRemaining = Math.max(0, activeEvent.warningRemaining - delta);
      if (activeEvent.warningRemaining <= 0) {
        activeEvent.x += activeEvent.direction * 82 * delta;
        if (activeEvent.x <= 14 || activeEvent.x >= canvas.width - 14) {
          activeEvent.direction *= -1;
          activeEvent.x = clamp(activeEvent.x, 14, canvas.width - 14);
        }
        if (Math.abs(game.player.x - activeEvent.x) < 14 && activeEvent.hitCooldown <= 0) {
          activeEvent.hitCooldown = 0.65;
          damagePlayer(4, { shieldDamage: 3 });
        }
      }
    } else if (activeEvent.type === "gravity-well") {
      const deltaX = activeEvent.x - game.player.x;
      const deltaY = activeEvent.y - game.player.y;
      const distance = Math.hypot(deltaX, deltaY);
      if (distance > 8 && distance < 190) {
        const pull = 34 * delta;
        game.player.x = clamp(game.player.x + deltaX / distance * pull, 16, canvas.width - 16);
        game.player.y = clamp(game.player.y + deltaY / distance * pull, 50, canvas.height - 38);
      }
      if (distance < 24 && activeEvent.hitCooldown <= 0) {
        activeEvent.hitCooldown = 0.65;
        damagePlayer(4, { shieldDamage: 3 });
      }
    } else if (activeEvent.type === "plasma-rain") {
      activeEvent.hazardSpawnElapsed += delta;
      while (activeEvent.hazardSpawnElapsed >= 0.65) {
        activeEvent.hazardSpawnElapsed -= 0.65;
        const startX = 20 + Math.random() * (canvas.width - 40);
        const startY = 112;
        const angle = Math.atan2(game.player.y - startY, game.player.x - startX);
        game.enemyBullets.push({
          x: startX,
          y: startY,
          vx: Math.cos(angle) * 145,
          vy: Math.sin(angle) * 145,
          color: "#b9f4ff",
          shape: "diamond",
          damage: 4,
          shieldDamage: 3,
          telegraphRemaining: 0.25
        });
      }
    }
    for (let index = game.arenaMines.length - 1; index >= 0; index--) {
      const mine = game.arenaMines[index];
      if (mine.explosionRemaining > 0) {
        mine.explosionRemaining = Math.max(0, mine.explosionRemaining - delta);
        if (mine.explosionRemaining === 0) game.arenaMines.splice(index, 1);
        continue;
      }
      mine.fuseRemaining -= delta;
      if (mine.fuseRemaining <= 0) {
        mine.explosionRemaining = 0.3;
        if (Math.hypot(game.player.x - mine.x, game.player.y - mine.y) <= 52) {
          damagePlayer(4, { shieldDamage: 3 });
        }
      }
    }
    if (activeEvent.remaining <= 0) {
      game.activeArenaEvent = null;
      game.arenaMines = [];
    }
    renderArenaEventHud();
  }
  for (let index = game.meteors.length - 1; index >= 0; index--) {
    const meteor = game.meteors[index];
    meteor.x += meteor.vx * delta;
    meteor.y += meteor.vy * delta;
    meteor.rotation += delta * 2;
    if (meteor.y - meteor.radius > canvas.height) {
      game.meteors.splice(index, 1);
      continue;
    }
    if (Math.hypot(game.player.x - meteor.x, game.player.y - meteor.y) <= meteor.radius + 12) {
      game.meteors.splice(index, 1);
      damagePlayer(4, { shieldDamage: 3 });
      if (game.lives <= 0 && !game.lastBreathActive) return;
    }
  }
}

function scheduleDiamondTokenDrop(delta) {
  if (game.eventId || game.trainingMode) return;
  game.diamondTokenElapsed += delta;
  while (game.diamondTokenElapsed >= DIAMOND_TOKEN_INTERVAL_SECONDS) {
    game.diamondTokenElapsed -= DIAMOND_TOKEN_INTERVAL_SECONDS;
    if (Math.random() < DIAMOND_TOKEN_DROP_CHANCE) {
      game.powerUps.push({
        x: 18 + Math.random() * (canvas.width - 36),
        y: -16,
        speed: 88,
        type: "diamond-token"
      });
    }
  }
}

function collectDiamondToken(powerUp) {
  if (game.elapsed < (powerUp.nextAttemptAt || 0)) return false;
  const rewardAmount = Math.min(DIAMOND_TOKEN_REWARD, MAX_CURRENCY_BALANCE - account.diamonds);
  if (rewardAmount <= 0) {
    showToast(t("diamondWalletFull"));
    return true;
  }
  try {
    persistAccount({
      ...account,
      diamonds: account.diamonds + rewardAmount
    });
  } catch (error) {
    powerUp.nextAttemptAt = game.elapsed + 2;
    showToast(error.message);
    return false;
  }
  showToast(t("diamondTokenCollected").replace("{amount}", String(rewardAmount)));
  return true;
}

function updateGame(delta) {
  if (game.lastBreathActive) {
    const previousLifeCount = Math.ceil(game.lastBreathRemaining / 10);
    game.lastBreathRemaining = Math.max(0, game.lastBreathRemaining - delta);
    game.powerUps = [];
    if (Math.ceil(game.lastBreathRemaining / 10) !== previousLifeCount ||
      game.lastBreathRemaining <= 0) {
      renderLives();
      updatePowerupStatus();
      renderCloseCallHud();
    }
    if (game.lastBreathRemaining <= 0) {
      game.lastBreathActive = false;
      renderLives();
      renderCloseCallHud();
      handlePlayerDeath();
      return;
    }
  }
  if (game.eventId === CLOSE_CALL_EVENT_ID && updateCloseCall(delta)) return;
  const enemyDelta = game.temporalDistortionUntil > game.elapsed
    ? delta * TEMPORAL_DISTORTION_SCALE
    : delta;
  game.damageCooldown = Math.max(0, game.damageCooldown - delta);
  if (game.combo > 0) {
    game.comboTimer = Math.max(0, game.comboTimer - delta);
    if (game.comboTimer <= 0) game.combo = 0;
    renderCombo();
  }
  if (game.extraLivesUntil > 0 && game.elapsed >= game.extraLivesUntil) {
    game.extraLivesUntil = 0;
    game.lives = Math.min(game.lives, maximumPlayerLives());
    renderLives();
  }
  const frostTokenEvent = game.eventId === FROST_TOKEN_EVENT_ID
    ? eventData.events.find((event) => event.id === FROST_TOKEN_EVENT_ID &&
      event.startsAt <= Date.now() && event.endsAt > Date.now())
    : null;
  const yetiEvent = game.eventId === YETI_EVENT_ID;
  updateArenaEvents(delta);
  if (game.lives <= 0 && !game.lastBreathActive) return;
  if (yetiEvent) {
    game.christmasBellElapsed += delta;
    if (game.christmasBellElapsed >= 20) {
      game.christmasBellElapsed %= 20;
      if (game.eventArena?.som?.melodiaNatal) playEventAudio(eventAudio.bells);
    }
  }
  if (!game.trainingMode && game.eventId !== CLOSE_CALL_EVENT_ID &&
    (frostTokenEvent || canCollectPassTokens())) {
    game.passTokenElapsed += delta;
    const tokenInterval = frostTokenEvent?.tokenIntervalSeconds || battlePassData.tokenIntervalSeconds;
    if (game.passTokenElapsed >= tokenInterval) {
      game.passTokenElapsed %= tokenInterval;
      game.powerUps.push({
        x: 18 + Math.random() * (canvas.width - 36),
        y: -16,
        speed: 88,
        type: frostTokenEvent ? "frost-token" : "pass-token",
        tokenStyle: Math.random() < 0.5 ? "lights" : "snowflake"
      });
    }
  }
  if (game.eventId !== CLOSE_CALL_EVENT_ID) scheduleDiamondTokenDrop(delta);
  if (!game.trainingMode) {
    if (!yetiEvent && game.eventId !== CLOSE_CALL_EVENT_ID &&
      !game.boss && game.elapsed >= game.nextBossAt) {
      spawnBoss();
      if (game.modifierOfferActive) return;
    }
    updateBoss(enemyDelta);
  }

  if (game.boss?.phase !== "arriving") {
    game.shotElapsed += delta;
    const shotInterval = (SHOT_INTERVAL_MS / 1000) *
      (selectedSkins.ship === "ship-frost-race" ? 1.1 : 1) *
      Math.max(0.45, 1 - modifierStacks("rapid-fire") * 0.06);
    if (game.shotElapsed >= shotInterval) {
      game.shotElapsed %= shotInterval;
      playSound("shoot");
      const lanes = game.elapsed < game.tripleShotUntil ? [-10, 0, 10] : [0];
      const currentShotSkin = selectedSkin("shot");
      const fireworkShot = currentShotSkin.shape === "fireworks";
      const baseDamage = Math.max(1, upgradeValue("damage") + (selectedSkins.shot === "shot-double-gold" ? 1 : 0) +
        (selectedSkins.ship === "ship-special-ice" ? 3 : 0) -
        (selectedSkins.shot === "shot-frost-race" ? 1 : 0));
      for (const lane of lanes) {
        const ornamentStage = selectedSkins.ship === "ship-christmas-ornament"
          ? christmasOrnamentStage(currentChristmasScore())
          : 0;
        for (const shotOffset of (fireworkShot ? [-5, 5] : [0])) {
          game.bullets.push({
            x: game.player.x + lane + shotOffset,
            y: game.player.y - 17,
            speed: 460,
            firework: fireworkShot,
            radioWave: currentShotSkin.shape === "radio-wave",
            radius: currentShotSkin.shape === "radio-wave" ? 5 : undefined,
            damage: Math.max(0.25, baseDamage * (currentShotSkin.damageMultiplier || 1)) *
              (1 + ornamentStage / 100) * (1 + modifierStacks("heavy-hitter") * 0.15)
          });
        }
      }
    }
  }

  if (!game.trainingMode && !game.boss) {
    if (yetiEvent) {
      updateYetiHorde(delta);
      if (game.modifierOfferActive) return;
    } else if (game.eventId === CLOSE_CALL_EVENT_ID) {
      const interval = closeCallEvent().closeCall.spawnIntervalSeconds;
      game.spawnElapsed += delta;
      if (game.spawnElapsed >= interval) {
        game.spawnElapsed %= interval;
        const kamikaze = Math.random() < KAMIKAZE_SPAWN_CHANCE;
        game.enemies.push({
          x: 18 + Math.random() * (canvas.width - 36),
          y: -18,
          speed: closeCallEvent().closeCall.maximumEnemySpeed,
          health: kamikaze ? 2 : 1,
          type: kamikaze ? "kamikaze" : "standard",
          state: "approaching"
        });
      }
    } else {
      game.spawnElapsed += delta;
      const enemyRushSpawnElapsed = game.activeArenaEvent?.type === "enemy-rush" ? 0.3 : 0;
      if (enemyRushSpawnElapsed > 0) game.activeArenaEvent.spawnElapsed =
        (game.activeArenaEvent.spawnElapsed || 0) + delta;
      if (game.spawnElapsed >= Math.max(0.42, 1.05 - game.elapsed * 0.008) ||
        enemyRushSpawnElapsed > 0 && game.activeArenaEvent.spawnElapsed >= enemyRushSpawnElapsed) {
        game.spawnElapsed = 0;
        if (enemyRushSpawnElapsed > 0) game.activeArenaEvent.spawnElapsed = 0;
        const kamikaze = Math.random() < KAMIKAZE_SPAWN_CHANCE;
        game.enemies.push({
          x: 18 + Math.random() * (canvas.width - 36),
          y: -18,
          speed: enemySpeedAt(
            kamikaze ? 96 + Math.random() * 35 : 70 + Math.random() * 65,
            kamikaze ? 0.35 : 0.8
          ),
          health: kamikaze ? 2 : 1,
          type: kamikaze ? "kamikaze" : "standard",
          state: "approaching",
          eventWaveEnemy: game.activeArenaEvent?.type === "enemy-rush"
        });
      }
    }
  }
  game.bullets = game.bullets.filter((bullet) => {
    bullet.y -= bullet.speed * delta;
    if (bullet.radioWave) bullet.radius = Math.min(24, bullet.radius + delta * 42);
    return bullet.y > -30;
  });
  if (game.trainingMode) {
    for (const target of game.trainingTargets) {
      target.x += target.direction * target.speed * delta;
      if (target.x < 28 || target.x > canvas.width - 28) target.direction *= -1;
      target.y = target.baseY + Math.sin(game.elapsed * 1.4 + target.phase) * 13;
    }
    for (let bulletIndex = game.bullets.length - 1; bulletIndex >= 0; bulletIndex--) {
      const bullet = game.bullets[bulletIndex];
      const hitTarget = game.trainingTargets.find((target) =>
        Math.abs(bullet.x - target.x) < 16 + (bullet.radius || 0) &&
        Math.abs(bullet.y - target.y) < 16 + (bullet.radius || 0));
      if (!hitTarget) continue;
      hitTarget.flashUntil = game.elapsed + 0.18;
      game.bullets.splice(bulletIndex, 1);
      game.trainingHits += 1;
      $("#training-hit-counter").textContent = t("trainingHits").replace(
        "{count}",
        String(game.trainingHits)
      );
      burst(hitTarget.x, hitTarget.y);
    }
    game.stars.forEach((star) => {
      star.y += star.speed * delta;
      if (star.y > canvas.height) { star.y = 0; star.x = Math.random() * canvas.width; }
    });
    updateGameParticles(delta);
    return;
  }
  if (game.iceFrozenUntil <= game.elapsed) {
    game.enemies.forEach((enemy) => {
      const speed = enemy.speed * (1 - modifierStacks("slow-enemies") * 0.05);
      if (enemy.type === "kamikaze") {
        const originalSpeed = enemy.speed;
        enemy.speed = speed;
        updateKamikaze(enemy, enemyDelta);
        enemy.speed = originalSpeed;
      } else if (game.eventId === CLOSE_CALL_EVENT_ID &&
        Math.hypot(game.player.x - enemy.x, game.player.y - enemy.y) <= CLOSE_CALL_AGGRO_DISTANCE) {
        const distance = Math.hypot(game.player.x - enemy.x, game.player.y - enemy.y) || 1;
        enemy.x += (game.player.x - enemy.x) / distance * speed * enemyDelta;
        enemy.y += (game.player.y - enemy.y) / distance * speed * enemyDelta;
      } else enemy.y += speed * enemyDelta;
    });
  }
  game.enemyBullets = game.enemyBullets.filter((bullet) => {
    if (bullet.telegraphRemaining > 0) {
      bullet.telegraphRemaining = Math.max(0, bullet.telegraphRemaining - enemyDelta);
      return true;
    }
    if (bullet.homing) {
      const targetAngle = Math.atan2(game.player.y - bullet.y, game.player.x - bullet.x);
      const currentAngle = Math.atan2(bullet.vy, bullet.vx);
      let angleDifference = targetAngle - currentAngle;
      while (angleDifference > Math.PI) angleDifference -= Math.PI * 2;
      while (angleDifference < -Math.PI) angleDifference += Math.PI * 2;
      const angle = currentAngle + angleDifference * Math.min(1, (bullet.homingRate || 5) * enemyDelta);
      const speed = Math.hypot(bullet.vx, bullet.vy);
      bullet.vx = Math.cos(angle) * speed;
      bullet.vy = Math.sin(angle) * speed;
    }
    bullet.x += bullet.vx * enemyDelta;
    bullet.y += bullet.vy * enemyDelta;
    return bullet.y < canvas.height + 16 && bullet.x > -16 && bullet.x < canvas.width + 16;
  });
  game.powerUps.forEach((powerUp) => { powerUp.y += powerUp.speed * delta; });

  for (let bulletIndex = game.bullets.length - 1; bulletIndex >= 0; bulletIndex--) {
    const bullet = game.bullets[bulletIndex];
    if (game.boss?.phase === "vulnerable" &&
      Math.abs(bullet.x - game.boss.x) < 42 + (bullet.radioWave ? bullet.radius : 0) &&
      Math.abs(bullet.y - game.boss.y) < 37 + (bullet.radioWave ? bullet.radius : 0)) {
      damageBoss(game.boss, bullet.damage);
      game.bullets.splice(bulletIndex, 1);
      if (bullet.firework) fireworkBurst(bullet.x, bullet.y);
      else burst(bullet.x, bullet.y);
      continue;
    }
    const guardianIndex = game.boss?.guards.findIndex((guardian) =>
      Math.abs(bullet.x - guardian.x) < 15 && Math.abs(bullet.y - guardian.y) < 15
    ) ?? -1;
    if (guardianIndex >= 0) {
      const guardian = game.boss.guards[guardianIndex];
      guardian.health -= bullet.damage;
      game.bullets.splice(bulletIndex, 1);
      if (bullet.firework) fireworkBurst(bullet.x, bullet.y);
      else burst(bullet.x, bullet.y);
      if (guardian.health <= 0) {
        game.boss.guards.splice(guardianIndex, 1);
        game.kills += 1;
        awardEnemyKill();
      }
      renderBossHud();
      continue;
    }
    const enemyIndex = game.enemies.findIndex((enemy) =>
      Math.abs(bullet.x - enemy.x) < (bullet.radius || 15) &&
      Math.abs(bullet.y - enemy.y) < (bullet.radius || 17)
    );
    if (enemyIndex >= 0) {
      const enemy = game.enemies[enemyIndex];
      enemy.health -= bullet.damage;
      game.bullets.splice(bulletIndex, 1);
      if (bullet.firework) fireworkBurst(bullet.x, bullet.y);
      if (enemy.health <= 0) {
        game.enemies.splice(enemyIndex, 1);
        game.kills += 1;
        if (enemy.eventWaveEnemy) {
          game.yetiEnemiesDefeated += 1;
          renderYetiEventHud();
        }
        registerComboKill();
        const killPoints = scoreForEnemyKill();
        awardScore(killPoints);
        if (gameUsesStandardRules()) {
          stageMissionMetric("kills", 1);
          stageMissionMetric("score", scoreForEnemyKill());
        }
        burst(enemy.x, enemy.y);
      if (game.eventId !== CLOSE_CALL_EVENT_ID) {
        const shieldDropChance = Math.min(0.5,
          SHIELD_DROP_CHANCE * (1 + modifierStacks("shield-finder") + modifierStacks("extra-loot")));
        const tripleDropChance = Math.min(0.5,
          TRIPLE_SHOT_DROP_CHANCE * (1 + modifierStacks("extra-loot") * 0.5));
        if (Math.random() < shieldDropChance) {
          game.powerUps.push({ x: enemy.x, y: enemy.y, type: "shield", speed: 80 });
        }
        if (Math.random() < tripleDropChance) {
          game.powerUps.push({ x: enemy.x, y: enemy.y, type: "triple", speed: 80 });
        }
        const lootMultiplier = 1 + modifierStacks("extra-loot") * 0.5;
        for (const [type, dropChance] of [
          ["regeneration", REGENERATION_DROP_CHANCE],
          ["temporal-distortion", TEMPORAL_DISTORTION_DROP_CHANCE],
          ["titanic", TITANIC_DROP_CHANCE]
        ]) {
          if (Math.random() < Math.min(0.5, dropChance * lootMultiplier)) {
            game.powerUps.push({ x: enemy.x, y: enemy.y, type, speed: 80 });
          }
        }
      }
    }
  }
  }

  for (const guardian of game.boss?.guards || []) {
    if (Math.abs(guardian.x - game.player.x) < 20 && Math.abs(guardian.y - game.player.y) < 21) {
      damagePlayer(3, { shieldDamage: 2 });
      if (game.lives <= 0 && !game.lastBreathActive) return;
    }
  }
  for (let enemyIndex = game.enemies.length - 1; enemyIndex >= 0; enemyIndex--) {
    const enemy = game.enemies[enemyIndex];
    if (enemy.type === "kamikaze") {
      if (enemy.state === "exploding") {
        detonateKamikaze(enemy);
        if (game.lives <= 0 && !game.lastBreathActive) return;
        if (enemy.explosionRemaining <= 0) game.enemies.splice(enemyIndex, 1);
      } else if (enemy.y > canvas.height + 20) {
        game.enemies.splice(enemyIndex, 1);
      }
      continue;
    }
    if (enemy.y > canvas.height + 20 || (Math.abs(enemy.x - game.player.x) < 19 && Math.abs(enemy.y - game.player.y) < 21)) {
      game.enemies.splice(enemyIndex, 1);
      if (enemy.y < canvas.height) {
        damagePlayer(enemy.eventWaveEnemy ? 4 : 1, {
          shieldDamage: enemy.eventWaveEnemy ? 3 : 1
        });
        if (game.lives <= 0 && !game.lastBreathActive) return;
      }
    }
  }
  for (let bulletIndex = game.enemyBullets.length - 1; bulletIndex >= 0; bulletIndex--) {
    const bullet = game.enemyBullets[bulletIndex];
    if (Math.abs(bullet.x - game.player.x) < 13 && Math.abs(bullet.y - game.player.y) < 15) {
      game.enemyBullets.splice(bulletIndex, 1);
      damagePlayer(bullet.damage || 1, {
        shieldDamage: bullet.shieldDamage || 1
      });
      if (game.lives <= 0 && !game.lastBreathActive) return;
    }
  }
  if (game.lastBreathActive) game.powerUps = [];
  for (let index = game.powerUps.length - 1; index >= 0; index--) {
    const powerUp = game.powerUps[index];
    if (powerUp.y > canvas.height + 15) {
      game.powerUps.splice(index, 1);
      continue;
    }
    const pickupRange = 23 + modifierStacks("magnet") * 9;
    if (Math.abs(powerUp.x - game.player.x) < pickupRange &&
      Math.abs(powerUp.y - game.player.y) < pickupRange + 2) {
      if (powerUp.type === "pass-token") {
        if (collectBattlePassToken()) game.passTokensCollected += 1;
        game.powerUps.splice(index, 1);
        continue;
      }
      if (powerUp.type === "frost-token") {
        collectFrostEventToken();
        game.powerUps.splice(index, 1);
        continue;
      }
      if (powerUp.type === "diamond-token") {
        if (!collectDiamondToken(powerUp)) continue;
        game.powerUps.splice(index, 1);
        playSound("success");
        continue;
      }
      game.powerUps.splice(index, 1);
      collectGamePowerUp(powerUp);
    }
  }
  if (Math.floor(game.elapsed) > game.missionSeconds) {
    const seconds = Math.floor(game.elapsed) - game.missionSeconds;
    game.missionSeconds += seconds;
    stageMissionMetric("survivalSeconds", seconds);
  }
  game.stars.forEach((star) => {
    star.y += star.speed * delta;
    if (star.y > canvas.height) { star.y = 0; star.x = Math.random() * canvas.width; }
  });
  updateGameParticles(delta);
}

function drawArenaEvents() {
  const activeEvent = game.activeArenaEvent;
  if (activeEvent?.type === "energy") {
    const top = 118;
    const height = canvas.height - top - 70;
    context.save();
    context.fillStyle = "rgba(49, 234, 255, .16)";
    context.strokeStyle = "#5ef5ff";
    context.shadowColor = "#31eaff";
    context.shadowBlur = settings.quality === "minimum" ? 0 : 18;
    context.lineWidth = 2;
    context.fillRect(activeEvent.x, top, activeEvent.width, height);
    context.strokeRect(activeEvent.x, top, activeEvent.width, height);
    context.globalAlpha = 0.55;
    for (let y = top + 8; y < top + height; y += 24) {
      context.beginPath();
      context.moveTo(activeEvent.x + 5, y);
      context.lineTo(activeEvent.x + activeEvent.width - 5, y + 10);
      context.stroke();
    }
    context.restore();
  }
  if (activeEvent?.type === "laser-sweep") {
    const top = 118;
    const height = canvas.height - top - 70;
    context.save();
    context.globalAlpha = activeEvent.warningRemaining > 0 ? 0.38 : 0.8;
    context.strokeStyle = "#ff536b";
    context.shadowColor = "#ff536b";
    context.shadowBlur = settings.quality === "minimum" ? 0 : 14;
    context.lineWidth = activeEvent.warningRemaining > 0 ? 2 : 8;
    context.setLineDash(activeEvent.warningRemaining > 0 ? [7, 7] : []);
    context.beginPath();
    context.moveTo(activeEvent.x, top);
    context.lineTo(activeEvent.x, top + height);
    context.stroke();
    context.restore();
  }
  if (activeEvent?.type === "gravity-well") {
    context.save();
    context.strokeStyle = "#bd54ff";
    context.shadowColor = "#bd54ff";
    context.shadowBlur = settings.quality === "minimum" ? 0 : 12;
    context.globalAlpha = 0.55 + Math.sin(game.elapsed * 7) * 0.15;
    context.lineWidth = 2;
    for (const radius of [18, 34, 52]) {
      context.beginPath();
      context.arc(activeEvent.x, activeEvent.y, radius, 0, Math.PI * 2);
      context.stroke();
    }
    context.restore();
  }
  for (const mine of game.arenaMines) {
    context.save();
    const exploding = mine.explosionRemaining > 0;
    context.globalAlpha = exploding ? mine.explosionRemaining / 0.3 : 1;
    context.strokeStyle = exploding ? "#ff8c28" : "#ffd45c";
    context.fillStyle = exploding ? "rgba(255, 140, 40, .15)" : "rgba(255, 212, 92, .16)";
    context.shadowColor = context.strokeStyle;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 10;
    context.lineWidth = 2;
    context.beginPath();
    context.arc(mine.x, mine.y, exploding ? 52 : 10, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    if (!exploding) {
      context.beginPath();
      context.moveTo(mine.x - 4, mine.y);
      context.lineTo(mine.x + 4, mine.y);
      context.moveTo(mine.x, mine.y - 4);
      context.lineTo(mine.x, mine.y + 4);
      context.stroke();
    }
    context.restore();
  }
  if (!game.meteors.length) return;
  context.save();
  context.fillStyle = "#a99480";
  context.strokeStyle = "#f3d9b8";
  context.shadowColor = "#ffb76d";
  context.shadowBlur = settings.quality === "minimum" ? 0 : 9;
  context.lineWidth = 1.5;
  for (const meteor of game.meteors) {
    context.save();
    context.translate(meteor.x, meteor.y);
    context.rotate(meteor.rotation);
    context.beginPath();
    for (let point = 0; point < 8; point++) {
      const angle = point * Math.PI / 4;
      const radius = meteor.radius * (point % 2 ? 0.78 : 1);
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (point === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
    context.fill();
    context.stroke();
    context.restore();
  }
  context.restore();
}

function drawBossTelegraph() {
  const boss = game.boss;
  const telegraph = boss?.telegraph;
  if (!telegraph) return;
  const progress = 1 - telegraph.remaining / telegraph.duration;
  context.save();
  context.globalAlpha = 0.3 + Math.sin(game.elapsed * 24) * 0.16 + progress * 0.2;
  context.strokeStyle = boss.accentColor || boss.color;
  context.shadowColor = context.strokeStyle;
  context.shadowBlur = settings.quality === "minimum" ? 0 : 12;
  context.lineWidth = 2;
  context.setLineDash([8, 7]);
  if (telegraph.attack === "radial") {
    context.beginPath();
    context.arc(telegraph.x, telegraph.y, 52 + progress * 70, 0, Math.PI * 2);
    context.stroke();
  } else {
    const spreads = ["yeti-calm", "yeti-laser"].includes(telegraph.attack) ? [-0.16, 0, 0.16]
      : telegraph.attack === "spread" ? [-0.2, 0, 0.2]
        : telegraph.attack === "aimed" ? [-0.12, 0, 0.12]
          : telegraph.attack === "fan" ? [-0.32, -0.1, 0.1, 0.32]
            : telegraph.attack === "explosive" ? [-0.1, 0, 0.1] : [0];
    for (const spread of spreads) {
      const angle = telegraph.angle + spread;
      context.beginPath();
      context.moveTo(telegraph.x, telegraph.y);
      context.lineTo(telegraph.x + Math.cos(angle) * 720, telegraph.y + Math.sin(angle) * 720);
      context.stroke();
    }
  }
  context.restore();
}

function drawPlanetBands(skin, x, y, radius) {
  const bandColors = skin.id === "ship-jupiter" || skin.id === "ship-jupiter-brown-dwarf"
    ? ["#f1d7b0", "#b87953", "#8d5c46", "#f0d7b1", "#c58c64", "#ecd1aa", "#936349"]
    : skin.id === "ship-saturn"
      ? ["#f1dfb8", "#b58e65", "#e7d4ae", "#806750", "#e8d8ba", "#b99165", "#ead9b5"]
      : skin.id === "ship-uranus"
        ? ["#d7ffff", "#66b9c5", "#a9e3e1", "#4b9da9", "#d9ffff", "#7dcbd0", "#9de0df"]
        : skin.id === "ship-neptune"
          ? ["#8cb7ff", "#2341a1", "#4d74d8", "#142b83", "#759df2", "#1a358f", "#7299ec"]
          : skin.id === "ship-venus"
            ? ["#f4d5a0", "#c8874e", "#ebbd7e", "#a7653c", "#f2d29a", "#c17b48", "#f6dcae"]
            : ["#e8c89f", "#906c50", "#d2b698", "#78665b", "#edcfaa", "#a18263", "#d9c1a4"];
  context.save();
  context.translate(x, y);
  context.rotate(skin.id === "ship-uranus" ? 0.12 : -0.22);
  context.lineCap = "round";
  bandColors.forEach((color, index) => {
    const offset = (index - 3) * radius * 0.22;
    context.beginPath();
    context.moveTo(-radius, offset);
    context.bezierCurveTo(-radius * 0.48, offset - radius * 0.13, radius * 0.35, offset + radius * 0.12, radius, offset - radius * 0.04);
    context.strokeStyle = color;
    context.globalAlpha = index % 2 === 0 ? 0.62 : 0.42;
    context.lineWidth = Math.max(0.7, radius * 0.17);
    context.stroke();
  });
  if (skin.id === "ship-jupiter" || skin.id === "ship-jupiter-brown-dwarf" || skin.id === "ship-neptune") {
    context.globalAlpha = 0.92;
    context.fillStyle = skin.id === "ship-neptune" ? "#e68c78" : "#c85f43";
    context.beginPath();
    context.ellipse(radius * 0.35, radius * 0.18, radius * 0.22, radius * 0.12, -0.2, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = skin.id === "ship-neptune" ? "#f5c2a4" : "#f1c195";
    context.lineWidth = Math.max(0.7, radius * 0.08);
    context.stroke();
  }
  context.restore();
}

function drawPlanetSkin(skin, x, y, radius) {
  const gradient = context.createRadialGradient(
    x - radius * 0.34, y - radius * 0.42, radius * 0.06,
    x + radius * 0.12, y + radius * 0.12, radius * 1.28
  );
  gradient.addColorStop(0, skin.id === "ship-earth" ? "#7edbff" : skin.accentColor || skin.color);
  gradient.addColorStop(0.42, skin.color);
  gradient.addColorStop(1, skin.id === "ship-mercury" ? "#24272e" : "#071022");
  context.fillStyle = gradient;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
  context.save();
  context.beginPath();
  context.arc(x, y, radius - 0.4, 0, Math.PI * 2);
  context.clip();

  if (skin.id === "ship-earth") {
    context.fillStyle = "#83a96a";
    context.beginPath();
    context.moveTo(x - radius * .78, y - radius * .12);
    context.lineTo(x - radius * .48, y - radius * .52);
    context.lineTo(x - radius * .1, y - radius * .36);
    context.lineTo(x - radius * .18, y - radius * .02);
    context.lineTo(x - radius * .42, y + radius * .2);
    context.lineTo(x - radius * .32, y + radius * .6);
    context.lineTo(x - radius * .68, y + radius * .48);
    context.closePath();
    context.fill();
    context.beginPath();
    context.moveTo(x + radius * .1, y - radius * .68);
    context.lineTo(x + radius * .68, y - radius * .5);
    context.lineTo(x + radius * .74, y - radius * .12);
    context.lineTo(x + radius * .42, y + radius * .02);
    context.lineTo(x + radius * .28, y + radius * .42);
    context.lineTo(x + radius * .04, y + radius * .3);
    context.lineTo(x - radius * .02, y - radius * .16);
    context.closePath();
    context.fill();
    context.strokeStyle = "rgba(255,255,255,.62)";
    context.lineWidth = Math.max(0.7, radius * .11);
    for (let cloud = -1; cloud <= 1; cloud++) {
      context.beginPath();
      context.ellipse(x + cloud * radius * .17, y - cloud * radius * .22, radius * .72, radius * .13, -0.38, 0.2, Math.PI * 1.2);
      context.stroke();
    }
  } else if (skin.id === "ship-mercury") {
    for (const [dx, dy, crater] of [[-.42, -.22, .18], [.34, -.34, .24], [.38, .32, .15], [-.2, .47, .12]]) {
      context.fillStyle = "rgba(39,37,38,.44)";
      context.beginPath();
      context.ellipse(x + dx * radius, y + dy * radius, crater * radius, crater * radius * .7, .2, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = "rgba(235,219,196,.48)";
      context.lineWidth = Math.max(.55, radius * .06);
      context.stroke();
    }
  } else if (["ship-jupiter", "ship-jupiter-brown-dwarf", "ship-saturn", "ship-uranus", "ship-neptune", "ship-venus"].includes(skin.id)) {
    drawPlanetBands(skin, x, y, radius);
  } else if (skin.shape === "sun-orb") {
    for (let flare = 0; flare < 5; flare++) {
      const angle = flare * 2.4 + 0.4;
      context.fillStyle = flare % 2 ? "rgba(255,247,165,.36)" : "rgba(235,84,28,.32)";
      context.beginPath();
      context.ellipse(
        x + Math.cos(angle) * radius * .48,
        y + Math.sin(angle) * radius * .45,
        radius * .22, radius * .12, angle, 0, Math.PI * 2
      );
      context.fill();
    }
  }

  const highlight = context.createRadialGradient(
    x - radius * .34, y - radius * .42, 0,
    x - radius * .24, y - radius * .3, radius * .82
  );
  highlight.addColorStop(0, "rgba(255,255,255,.42)");
  highlight.addColorStop(.38, "rgba(255,255,255,.08)");
  highlight.addColorStop(1, "rgba(0,0,0,.36)");
  context.fillStyle = highlight;
  context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  context.restore();
  context.strokeStyle = skin.accentColor || skin.color;
  context.lineWidth = 1;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.stroke();
}

function drawMoonSphere(x, y, radius) {
  const surface = context.createRadialGradient(
    x - radius * 0.38, y - radius * 0.42, radius * 0.04,
    x + radius * 0.16, y + radius * 0.18, radius * 1.28
  );
  surface.addColorStop(0, "#f0eee8");
  surface.addColorStop(0.38, "#c8c5c0");
  surface.addColorStop(0.76, "#96928f");
  surface.addColorStop(1, "#454448");
  context.fillStyle = surface;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();

  context.save();
  context.beginPath();
  context.arc(x, y, radius - 0.2, 0, Math.PI * 2);
  context.clip();
  const maria = [
    [-0.28, -0.3, 0.21, 0.14],
    [0.26, -0.17, 0.25, 0.17],
    [0.02, 0.27, 0.31, 0.17],
    [-0.47, 0.19, 0.13, 0.11],
    [0.47, 0.38, 0.12, 0.09]
  ];
  for (const [dx, dy, width, height] of maria) {
    context.fillStyle = "rgba(75, 73, 73, .22)";
    context.beginPath();
    context.ellipse(x + dx * radius, y + dy * radius, width * radius, height * radius, -0.2, 0, Math.PI * 2);
    context.fill();
  }
  const craters = [
    [-0.53, -0.5, 0.09], [-0.08, -0.58, 0.065], [0.36, -0.53, 0.1],
    [0.59, -0.19, 0.12], [0.43, 0.08, 0.075], [0.13, 0.55, 0.08],
    [-0.36, 0.54, 0.1], [-0.62, 0.04, 0.075], [-0.12, -0.03, 0.055]
  ];
  for (const [dx, dy, size] of craters) {
    const craterX = x + dx * radius;
    const craterY = y + dy * radius;
    const craterRadius = size * radius;
    context.fillStyle = "rgba(54, 53, 55, .28)";
    context.beginPath();
    context.ellipse(craterX, craterY, craterRadius, craterRadius * 0.78, -0.16, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "rgba(244, 241, 234, .42)";
    context.lineWidth = Math.max(0.45, radius * 0.045);
    context.beginPath();
    context.ellipse(craterX - craterRadius * 0.08, craterY - craterRadius * 0.1,
      craterRadius * 0.92, craterRadius * 0.7, -0.16, Math.PI * 1.12, Math.PI * 2.08);
    context.stroke();
  }
  const shadow = context.createRadialGradient(
    x - radius * 0.3, y - radius * 0.34, radius * 0.08,
    x + radius * 0.25, y + radius * 0.18, radius * 1.2
  );
  shadow.addColorStop(0, "rgba(255,255,255,.2)");
  shadow.addColorStop(0.46, "rgba(255,255,255,0)");
  shadow.addColorStop(1, "rgba(16,16,20,.48)");
  context.fillStyle = shadow;
  context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  context.restore();

  context.strokeStyle = "rgba(242, 240, 235, .72)";
  context.lineWidth = Math.max(0.55, radius * 0.07);
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.stroke();
}

function drawPlanetaryRing(skin, x, y, radiusX, radiusY, rotation) {
  const colors = skin.id === "shield-uranus-ring"
    ? ["#163c54", "#70d5dc", "#e0ffff", "#5ebdc5", "#23546a"]
    : skin.id === "shield-jupiter-ring"
      ? ["#5b402d", "#d5b68b", "#f1dfbf", "#a7835a", "#674b35"]
      : ["#342a28", "#a38a6b", "#e2d6c1", "#65574a", "#f5e8cf", "#a58b68", "#4b3b31"];
  context.save();
  context.translate(x, y);
  context.rotate(rotation);
  if (settings.quality !== "minimum" && skin.id === "shield-saturn-rings") {
    context.rotate(game.elapsed * 0.12);
  }
  const gradient = context.createLinearGradient(0, -radiusY, 0, radiusY);
  colors.forEach((color, index) => gradient.addColorStop(index / (colors.length - 1), color));
  const drawHalf = (front) => {
    context.save();
    context.beginPath();
    context.rect(-radiusX - 2, front ? 0 : -radiusY - 2, radiusX * 2 + 4, radiusY + 2);
    context.clip();
    context.globalAlpha = front ? .98 : .68;
    context.strokeStyle = gradient;
    for (let band = 0; band < colors.length; band++) {
      const inset = band * (skin.id === "shield-saturn-rings" ? 1.35 : 1.7);
      context.lineWidth = skin.id === "shield-saturn-rings" && band % 2 === 0 ? 2 : 1.15;
      context.beginPath();
      context.ellipse(0, 0, radiusX - inset, radiusY - inset * .48, 0, 0, Math.PI * 2);
      context.stroke();
    }
    context.strokeStyle = "rgba(255,255,255,.72)";
    context.lineWidth = .65;
    context.beginPath();
    context.ellipse(0, 0, radiusX - 1, radiusY - .6, 0, 0, Math.PI * 2);
    context.stroke();
    context.restore();
  };
  drawHalf(false);
  drawHalf(true);
  context.restore();
}

function drawSkinArtElement(element) {
  if (!element || element.shape === "none") return;
  const rotation = (element.rotation || 0) * Math.PI / 180;
  context.save();
  context.translate(element.offsetX || 0, element.offsetY || 0);
  context.rotate(rotation);
  context.fillStyle = element.fill || "transparent";
  context.strokeStyle = element.stroke || "transparent";
  context.lineWidth = element.strokeWidth || 1;
  context.setLineDash(Array.isArray(element.dash) ? element.dash : []);
  context.lineCap = "round";
  context.lineJoin = "round";
  context.shadowBlur = 0;
  context.shadowColor = "transparent";
  if (element.glow) {
    context.shadowColor = element.glow;
    context.shadowBlur = settings.quality === "minimum" ? 0 : element.glowBlur || 8;
  }

  const radius = element.radius || (element.size || 0) / 2;
  context.beginPath();
  if (element.shape === "circle") {
    context.arc(0, 0, radius, 0, Math.PI * 2);
  } else if (element.shape === "ellipse") {
    const endAngle = element.endAngle === undefined
      ? Math.PI * 2
      : element.endAngle > Math.PI * 2 ? element.endAngle * Math.PI / 180 : element.endAngle;
    const startAngle = element.startAngle === undefined
      ? 0
      : element.startAngle > Math.PI * 2 ? element.startAngle * Math.PI / 180 : element.startAngle;
    context.ellipse(0, 0, element.radiusX || radius, element.radiusY || radius, 0, startAngle, endAngle);
  } else if (element.shape === "square") {
    const size = element.size || radius * 2;
    context.rect(-size / 2, -size / 2, size, size);
  } else if (element.shape === "polygon" && Array.isArray(element.points) && element.points.length) {
    element.points.forEach(([x, y], index) => {
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.closePath();
  } else if (element.shape === "star" || element.shape === "hexagon") {
    const spikes = element.shape === "star" ? Math.max(2, element.spikes || 5) : 6;
    const points = spikes * (element.shape === "star" ? 2 : 1);
    for (let point = 0; point < points; point++) {
      const angle = -Math.PI / 2 + point * Math.PI * 2 / points;
      const pointRadius = element.shape === "star" && point % 2 === 1 ? radius * 0.62 : radius;
      const x = Math.cos(angle) * pointRadius;
      const y = Math.sin(angle) * pointRadius;
      if (point === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
  } else {
    context.restore();
    return;
  }
  if (element.fill) context.fill();
  if (element.stroke) context.stroke();
  context.restore();
}

const milkyWayTextureCache = new Map();

function milkyWayRandom(seed) {
  let value = seed >>> 0;
  return () => {
    let sample = (value += 0x6d2b79f5);
    sample = Math.imul(sample ^ (sample >>> 15), sample | 1);
    sample ^= sample + Math.imul(sample ^ (sample >>> 7), sample | 61);
    return ((sample ^ (sample >>> 14)) >>> 0) / 4294967296;
  };
}

function milkyWayRgba(hex, alpha) {
  const value = parseInt(hex.replace("#", ""), 16);
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`;
}

function createMilkyWayTexture(galaxy, { includeCore = true, includeArms = true } = {}) {
  const cacheKey = `${includeCore ? "core" : "no-core"}:${includeArms ? "arms" : "no-arms"}:${JSON.stringify(galaxy)}`;
  if (milkyWayTextureCache.has(cacheKey)) return milkyWayTextureCache.get(cacheKey);

  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 720;
  const ctx = canvas.getContext("2d");
  const size = 720;
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = size * 0.47;
  const core = galaxy.galacticCore;
  const spiral = galaxy.spiralArms;
  const colors = spiral.colors;
  const random = milkyWayRandom(galaxy.metadata.seed);
  ctx.clearRect(0, 0, size, size);

  if (includeCore && includeArms) {
    const halo = ctx.createRadialGradient(cx, cy, maxRadius * 0.05, cx, cy, maxRadius);
    halo.addColorStop(0, milkyWayRgba(colors.armIndigoHalo, 0.34));
    halo.addColorStop(0.55, milkyWayRgba(colors.armIndigoHalo, 0.14));
    halo.addColorStop(1, "rgba(3,5,12,0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, maxRadius, 0, Math.PI * 2);
    ctx.fill();
  }

  if (includeArms && spiral.visible) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const barEndDistance = core.barLength * maxRadius * 0.88;
    for (const arm of spiral.arms) {
      const startAngle = arm.startAngleDeg * Math.PI / 180;
      const totalAngle = arm.lengthTurns * Math.PI * 2;
      const steps = Math.floor(240 * arm.lengthTurns * spiral.densityMultiplier);
      for (let index = 0; index <= steps; index += 1) {
        const progress = index / steps;
        const theta = startAngle + progress * totalAngle;
        const radius = barEndDistance * 0.45 +
          Math.pow(progress, 0.86) * maxRadius * 0.86;
        if (radius > maxRadius * 0.96) continue;
        const x = cx + Math.cos(theta) * radius;
        const y = cy + Math.sin(theta) * radius;
        const envelope = Math.sin(Math.min(1, progress * 1.15) * Math.PI * 0.85) *
          (1 - progress * 0.25);
        const armRadius = arm.width * maxRadius * (0.65 + progress * 0.65);
        const alpha = arm.strength * envelope * 0.085;

        const middle = ctx.createRadialGradient(x, y, 0, x, y, armRadius * 1.35);
        middle.addColorStop(0, milkyWayRgba(colors.armBlueMid, alpha));
        middle.addColorStop(0.55, milkyWayRgba(colors.armIndigoHalo, alpha * 0.55));
        middle.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = middle;
        ctx.beginPath();
        ctx.arc(x, y, armRadius * 1.35, 0, Math.PI * 2);
        ctx.fill();

        const bright = ctx.createRadialGradient(x, y, 0, x, y, armRadius * 0.62);
        bright.addColorStop(0, milkyWayRgba(colors.armBlueBright, alpha * 1.25));
        bright.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = bright;
        ctx.beginPath();
        ctx.arc(x, y, armRadius * 0.62, 0, Math.PI * 2);
        ctx.fill();

        const starCount = Math.ceil(3 * spiral.densityMultiplier);
        for (let starIndex = 0; starIndex < starCount; starIndex += 1) {
          const spread = (random() - 0.5) * armRadius * 1.35;
          const perpendicular = theta + Math.PI / 2;
          const starX = x + Math.cos(perpendicular) * spread + (random() - 0.5) * 6;
          const starY = y + Math.sin(perpendicular) * spread + (random() - 0.5) * 6;
          const starSize = 0.4 + random() * 1.15;
          const starAlpha = (0.18 + random() * 0.55) * arm.strength * (1 - progress * 0.35);
          ctx.fillStyle = milkyWayRgba(colors.starWhite, starAlpha);
          ctx.beginPath();
          ctx.arc(starX, starY, starSize, 0, Math.PI * 2);
          ctx.fill();
        }

        if (random() < 0.24 * spiral.hiiNebulaDensity * arm.strength &&
          progress > 0.12 && progress < 0.92) {
          const offset = (random() - 0.5) * armRadius * 0.85;
          const nebulaX = x + Math.cos(theta + Math.PI / 2) * offset;
          const nebulaY = y + Math.sin(theta + Math.PI / 2) * offset;
          const nebulaRadius = 3.5 + random() * 7.5;
          const nebula = ctx.createRadialGradient(
            nebulaX, nebulaY, 0, nebulaX, nebulaY, nebulaRadius
          );
          nebula.addColorStop(0, milkyWayRgba(colors.hiiPink, 0.55 * arm.strength));
          nebula.addColorStop(0.45, milkyWayRgba(colors.hiiRed, 0.32 * arm.strength));
          nebula.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = nebula;
          ctx.beginPath();
          ctx.arc(nebulaX, nebulaY, nebulaRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    for (const arm of spiral.arms) {
      if (!arm.hasDustLane) continue;
      const startAngle = arm.startAngleDeg * Math.PI / 180;
      const totalAngle = arm.lengthTurns * Math.PI * 2;
      const dustSteps = Math.floor(160 * arm.lengthTurns);
      for (let index = 6; index < dustSteps; index += 1) {
        const progress = index / dustSteps;
        const theta = startAngle + progress * totalAngle;
        const radius = (barEndDistance * 0.45 +
          Math.pow(progress, 0.86) * maxRadius * 0.86) * 0.94;
        const x = cx + Math.cos(theta) * radius;
        const y = cy + Math.sin(theta) * radius;
        const dustWidth = arm.width * maxRadius * 0.36;
        const dustAlpha = spiral.dustLaneOpacity * 0.16 * arm.strength *
          (1 - progress * 0.4);
        const dust = ctx.createRadialGradient(x, y, 0, x, y, dustWidth);
        dust.addColorStop(0, milkyWayRgba(colors.dustDark, dustAlpha));
        dust.addColorStop(1, "rgba(3,5,12,0)");
        ctx.fillStyle = dust;
        ctx.beginPath();
        ctx.arc(x, y, dustWidth, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  if (includeCore && core.visible) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.translate(cx, cy);
    ctx.rotate(core.barAngleDegrees * Math.PI / 180);
    const barLength = core.barLength * maxRadius * 1.65;
    const barWidth = core.barWidth * maxRadius * 1.65;
    const barGradient = ctx.createLinearGradient(-barLength, 0, barLength, 0);
    barGradient.addColorStop(0, core.colors.outerWarm);
    barGradient.addColorStop(0.35, core.colors.midAmber);
    barGradient.addColorStop(0.5, core.colors.innerGold);
    barGradient.addColorStop(0.65, core.colors.midAmber);
    barGradient.addColorStop(1, core.colors.outerWarm);
    ctx.globalAlpha = Math.min(1, core.intensity / 1.25);
    ctx.fillStyle = barGradient;
    ctx.beginPath();
    ctx.ellipse(0, 0, barLength, barWidth, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const bulgeRadius = core.bulgeRadius * maxRadius * 1.45;
    const bulge = ctx.createRadialGradient(
      cx, cy, 0, cx, cy, bulgeRadius * 1.4
    );
    bulge.addColorStop(0, core.colors.centerCore);
    bulge.addColorStop(0.22, core.colors.innerGold);
    bulge.addColorStop(0.5, core.colors.midAmber);
    bulge.addColorStop(0.8, core.colors.outerWarm);
    bulge.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = bulge;
    ctx.beginPath();
    ctx.arc(cx, cy, bulgeRadius * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  milkyWayTextureCache.set(cacheKey, canvas);
  return canvas;
}

function drawMilkyWayArtwork(artwork, mode = artwork.mode) {
  if (mode === "spiral-shield") {
    const galaxy = artwork.galaxy;
    const radius = artwork.radius || 98;
    const texture = createMilkyWayTexture(galaxy, { includeCore: false });
    const drawSize = radius * 2.8;
    context.globalAlpha = 0.9;
    context.rotate(game.elapsed * galaxy.spiralArms.rotationSpeed);
    context.drawImage(texture, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
    return;
  }
  if (mode === "full-galaxy") {
    const galaxy = artwork.galaxy;
    const radius = artwork.radius || 44;
    context.save();
    const texture = createMilkyWayTexture(galaxy, { includeArms: false });
    const drawSize = radius * 3;
    context.drawImage(texture, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
    context.restore();
    return;
  }

  const galaxy = artwork.galaxy;
  const core = galaxy.galacticCore;
  const spiral = galaxy.spiralArms;
  const starfield = galaxy.starfield;
  const radius = artwork.radius || 98;
  const colors = spiral.colors;
  const fullGalaxy = artwork.mode === "full-galaxy";
  let seed = galaxy.metadata.seed >>> 0;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  context.save();
  if (fullGalaxy) {
    const halo = context.createRadialGradient(0, 0, radius * 0.08, 0, 0, radius * 1.35);
    halo.addColorStop(0, `${colors.armIndigoHalo}77`);
    halo.addColorStop(0.62, `${colors.armBlueMid}44`);
    halo.addColorStop(1, "transparent");
    context.fillStyle = halo;
    context.beginPath();
    context.arc(0, 0, radius * 1.35, 0, Math.PI * 2);
    context.fill();
  } else {
    const diskGlow = context.createRadialGradient(0, 0, radius * 0.08, 0, 0, radius);
    diskGlow.addColorStop(0, `${colors.armIndigoHalo}99`);
    diskGlow.addColorStop(0.52, `${colors.armBlueMid}cc`);
    diskGlow.addColorStop(0.82, `${colors.armBlueMid}bb`);
    diskGlow.addColorStop(0.96, `${colors.armBlueBright}88`);
    diskGlow.addColorStop(1, "transparent");
    context.fillStyle = diskGlow;
    context.beginPath();
    context.arc(0, 0, radius, 0, Math.PI * 2);
    context.fill();

    for (const ring of [
      { radius: 0.68, color: colors.armIndigoHalo, width: 0.055, alpha: 0.72 },
      { radius: 0.83, color: colors.armBlueMid, width: 0.065, alpha: 0.62 },
      { radius: 0.95, color: colors.armBlueBright, width: 0.025, alpha: 0.82 }
    ]) {
      context.globalAlpha = ring.alpha;
      context.strokeStyle = ring.color;
      context.lineWidth = radius * ring.width;
      context.shadowColor = ring.color;
      context.shadowBlur = settings.quality === "minimum" ? 0 : 7;
      context.beginPath();
      context.arc(0, 0, radius * ring.radius, 0, Math.PI * 2);
      context.stroke();
    }
  }
  context.shadowBlur = 0;

  for (let index = 0; index < starfield.count; index += 1) {
    const angle = random() * Math.PI * 2;
    const distance = Math.sqrt(random()) * radius * (fullGalaxy ? 1.28 : 0.94);
    context.globalAlpha = fullGalaxy ? 0.35 + random() * 0.5 : 0.18 + random() * 0.28;
    context.fillStyle = starfield.colorTemperatures[index % starfield.colorTemperatures.length];
    context.beginPath();
    context.arc(Math.cos(angle) * distance, Math.sin(angle) * distance,
      fullGalaxy ? 0.45 + random() * 1.1 : 0.7 + random() * 0.8, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;

  context.save();
  if (spiral.rotationSpeed) context.rotate(game.elapsed * spiral.rotationSpeed);
  if (spiral.visible) {
    for (const arm of spiral.arms) {
      const turns = arm.lengthTurns * (fullGalaxy ? Math.sqrt(spiral.armTightness / 2) : 1);
      const pointCount = Math.max(36, Math.round(86 * spiral.densityMultiplier * turns));
      const points = [];
      const startAngle = (arm.startAngleDeg * Math.PI) / 180;
      for (let index = 0; index <= pointCount; index += 1) {
        const progress = index / pointCount;
        const distance = radius * (0.08 + 0.84 * Math.pow(progress, fullGalaxy ? 1.15 : spiral.armTightness));
        const angle = startAngle + progress * Math.PI * 2 * turns;
        points.push({ x: Math.cos(angle) * distance, y: Math.sin(angle) * distance, angle });
      }

      const path = new Path2D();
      points.forEach((point, index) => {
        if (index === 0) path.moveTo(point.x, point.y);
        else path.lineTo(point.x, point.y);
      });
      const lineWidth = radius * arm.width * (fullGalaxy ? 0.42 : 0.22);
      context.save();
      context.globalAlpha = arm.strength * (fullGalaxy ? 0.58 : 0.32);
      context.strokeStyle = colors.armIndigoHalo;
      context.lineWidth = lineWidth * 2.5;
      context.lineCap = "round";
      context.lineJoin = "round";
      context.shadowColor = colors.armBlueMid;
      context.shadowBlur = settings.quality === "minimum" ? 0 : 12;
      context.stroke(path);
      const lastPoint = points[points.length - 1];
      const armGradient = context.createLinearGradient(
        points[0].x, points[0].y, lastPoint.x, lastPoint.y
      );
      armGradient.addColorStop(0, colors.armBlueMid);
      armGradient.addColorStop(0.55, colors.armBlueBright);
      armGradient.addColorStop(1, colors.armBlueMid);
      context.globalAlpha = arm.strength * (fullGalaxy ? 0.9 : 0.56);
      context.strokeStyle = armGradient;
      context.lineWidth = lineWidth;
      context.shadowBlur = settings.quality === "minimum" ? 0 : fullGalaxy ? 13 : 8;
      context.stroke(path);

      if (fullGalaxy) {
        for (let index = 2; index < points.length; index += 2) {
          const point = points[index];
          context.globalAlpha = arm.strength * (0.18 + random() * 0.25);
          context.fillStyle = index % 4 === 0 ? colors.armBlueBright : colors.starWhite;
          context.shadowColor = colors.armBlueBright;
          context.shadowBlur = settings.quality === "minimum" ? 0 : 4;
          context.beginPath();
          context.arc(point.x, point.y, 0.45 + random() * 0.7, 0, Math.PI * 2);
          context.fill();
        }
      }

      if (arm.hasDustLane) {
        const dustLane = new Path2D();
        points.forEach((point, index) => {
          const offset = lineWidth * 0.18;
          const x = point.x + Math.cos(point.angle) * offset;
          const y = point.y + Math.sin(point.angle) * offset;
          if (index === 0) dustLane.moveTo(x, y);
          else dustLane.lineTo(x, y);
        });
        context.globalAlpha = spiral.dustLaneOpacity * arm.strength * (fullGalaxy ? 0.72 : 0.45);
        context.strokeStyle = colors.dustDark;
        context.lineWidth = Math.max(1, lineWidth * 0.16);
        context.shadowBlur = 0;
        context.stroke(dustLane);
      }

      const nebulaStep = Math.max(fullGalaxy ? 4 : 5,
        Math.floor((fullGalaxy ? 8 : 12) / spiral.hiiNebulaDensity));
      for (let index = nebulaStep; index < points.length; index += nebulaStep) {
        const point = points[index];
        context.globalAlpha = arm.strength * (fullGalaxy ? 0.62 + random() * 0.22 : 0.25 + random() * 0.15);
        context.fillStyle = index % (nebulaStep * 2) === 0 ? colors.hiiPink : colors.hiiRed;
        context.shadowColor = context.fillStyle;
        context.shadowBlur = settings.quality === "minimum" ? 0 : 7;
        context.beginPath();
        context.arc(point.x, point.y, 1.2 + random() * 1.2, 0, Math.PI * 2);
        context.fill();
        context.globalAlpha = arm.strength * (fullGalaxy ? 0.58 : 0.35);
        context.fillStyle = colors.starWhite;
        context.shadowBlur = 0;
        context.beginPath();
        context.arc(point.x - 1, point.y + 0.7, 0.7, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    }
  }
  context.restore();

  if (core.visible) {
    context.save();
    context.rotate((core.barAngleDegrees * Math.PI) / 180);
    const barLength = radius * core.barLength;
    const barWidth = radius * core.barWidth;
    const barGradient = context.createLinearGradient(-barLength, 0, barLength, 0);
    barGradient.addColorStop(0, core.colors.outerWarm);
    barGradient.addColorStop(0.35, core.colors.midAmber);
    barGradient.addColorStop(0.5, core.colors.innerGold);
    barGradient.addColorStop(0.65, core.colors.midAmber);
    barGradient.addColorStop(1, core.colors.outerWarm);
    context.globalAlpha = Math.min(1, core.intensity / 1.25);
    context.fillStyle = barGradient;
    context.shadowColor = core.colors.midAmber;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 12;
    context.beginPath();
    context.ellipse(0, 0, barLength, barWidth, 0, 0, Math.PI * 2);
    context.fill();
    context.restore();

    const bulgeRadius = radius * core.bulgeRadius * 1.8;
    const bulge = context.createRadialGradient(0, 0, 0, 0, 0, bulgeRadius);
    bulge.addColorStop(0, core.colors.centerCore);
    bulge.addColorStop(0.3, core.colors.innerGold);
    bulge.addColorStop(0.68, core.colors.midAmber);
    bulge.addColorStop(1, `${core.colors.outerWarm}00`);
    context.globalAlpha = Math.min(1, core.intensity / 1.25);
    context.fillStyle = bulge;
    context.beginPath();
    context.arc(0, 0, bulgeRadius, 0, Math.PI * 2);
    context.fill();
  }

  if (!fullGalaxy) {
    context.globalAlpha = 0.9;
    context.strokeStyle = artwork.stroke;
    context.lineWidth = artwork.strokeWidth || 1;
    context.shadowColor = artwork.glow;
    context.shadowBlur = settings.quality === "minimum" ? 0 : artwork.glowBlur || 8;
    context.beginPath();
    context.arc(0, 0, radius, 0, Math.PI * 2);
    context.stroke();
  }
  context.restore();
}

function drawSkinArtwork(artwork, x, y, scale, artworkMode = artwork?.mode) {
  if (!artwork) return;
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);
  if (artwork.pulse && settings.quality !== "minimum") {
    context.globalAlpha *= 0.88 + Math.sin(game.elapsed * 3) * 0.12;
  }
  if (artwork.galaxy?.objectType === "barred-spiral-galaxy") {
    drawMilkyWayArtwork(artwork, artworkMode);
    context.restore();
    return;
  }
  const rotation = settings.quality === "minimum" ? 0 : (artwork.rotateSpeed || 0) * game.elapsed;
  if (rotation) context.rotate(rotation);
  for (const layer of artwork.backLayers || []) drawSkinArtElement(layer);
  drawSkinArtElement(artwork);
  if (artwork.clipLayers) {
    context.save();
    context.beginPath();
    context.arc(0, 0, artwork.radius || (artwork.size || 0) / 2, 0, Math.PI * 2);
    context.clip();
  }
  for (const layer of artwork.layers || []) drawSkinArtElement(layer);
  if (artwork.clipLayers) context.restore();
  context.restore();
}

function drawPopstarShipSkin(skin) {
  const design = skin.popstar;
  const x = game.player.x;
  const y = game.player.y;
  const scale = 17;
  const baseAlpha = context.globalAlpha;
  context.save();
  context.translate(x, y);
  context.shadowColor = design.colors.glow;
  context.shadowBlur = settings.quality === "minimum" ? 0 : 14;
  context.fillStyle = design.colors.primary;
  context.globalAlpha *= design.fillOpacity;
  context.beginPath();
  design.vertices.forEach(([pointX, pointY], index) => {
    if (index === 0) context.moveTo(pointX * scale, pointY * scale);
    else context.lineTo(pointX * scale, pointY * scale);
  });
  context.closePath();
  context.fill();
  context.globalAlpha = baseAlpha;
  context.strokeStyle = design.colors.secondary;
  context.lineWidth = design.strokeWidth;
  context.stroke();
  context.beginPath();
  design.innerAccent.forEach(([pointX, pointY], index) => {
    if (index === 0) context.moveTo(pointX * scale, pointY * scale);
    else context.lineTo(pointX * scale, pointY * scale);
  });
  context.closePath();
  context.fillStyle = design.colors.core;
  context.fill();
  context.strokeStyle = design.colors.secondary;
  context.lineWidth = 1;
  context.stroke();
  context.fillStyle = design.colors.glow;
  for (const [socketX, socketY] of design.thrusterSockets) {
    context.beginPath();
    context.ellipse(socketX * scale, socketY * scale, 2, 4, 0, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
}

function tracePopstarShieldPath(radius, shape) {
  const points = shape === "equalizer_octagon" ? 8 : 48;
  for (let index = 0; index <= points; index++) {
    const angle = -Math.PI / 2 + index * Math.PI * 2 / points;
    const scallop = shape === "scalloped_heart_halo"
      ? 1 + Math.cos(angle * 4) * 0.09
      : shape === "harmonic_pulse_circle"
        ? 1 + Math.sin(angle * 12) * 0.035
        : 1;
    const x = Math.cos(angle) * radius * scallop;
    const y = Math.sin(angle) * radius * scallop * 0.72;
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
}

function drawPopstarShield(skin) {
  const design = skin.popstar;
  const pulse = settings.quality === "minimum"
    ? 1
    : 1 + Math.sin(game.elapsed * design.pulseSpeed) * 0.035;
  const radius = 24 * design.radiusMultiplier * pulse;
  context.save();
  context.translate(game.player.x, game.player.y);
  if (settings.quality !== "minimum") context.rotate(game.elapsed * design.rotationSpeed);
  context.strokeStyle = design.colors.primary;
  context.shadowColor = design.colors.glow;
  context.shadowBlur = settings.quality === "minimum" ? 0 : 12;
  context.lineWidth = 1.8;
  for (let ring = 0; ring < design.ringCount; ring++) {
    const ringRadius = radius - ring * 4;
    context.beginPath();
    if (design.shape === "harmonic_pulse_circle") {
      context.ellipse(0, 0, ringRadius, ringRadius * 0.72, 0, 0, Math.PI * 2);
    } else {
      tracePopstarShieldPath(ringRadius, design.shape);
    }
    context.stroke();
  }
  if (design.orbitals.type === "equalizer_bars") {
    context.strokeStyle = design.colors.secondary;
    context.lineWidth = 2;
    for (let bar = 0; bar < design.orbitals.count; bar++) {
      const angle = bar * Math.PI * 2 / design.orbitals.count;
      const inner = radius + 1;
      const outer = radius + design.orbitals.size + (bar % 2) * 3;
      context.beginPath();
      context.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner * 0.72);
      context.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer * 0.72);
      context.stroke();
    }
  } else {
    for (let orbital = 0; orbital < design.orbitals.count; orbital++) {
      const angle = orbital * Math.PI * 2 / design.orbitals.count;
      const orbitalX = Math.cos(angle) * radius;
      const orbitalY = Math.sin(angle) * radius * 0.72;
      context.save();
      context.translate(orbitalX, orbitalY);
      context.rotate(-angle);
      context.fillStyle = orbital % 2 ? design.colors.secondary : design.colors.core;
      context.beginPath();
      if (design.orbitals.type === "music_notes_and_hearts" && orbital % 2 === 0) {
        context.ellipse(0, 2, 2.5, 2, -0.5, 0, Math.PI * 2);
        context.fill();
        context.fillRect(1.7, -design.orbitals.size, 1.2, design.orbitals.size + 2);
      } else {
        for (let point = 0; point < 8; point++) {
          const pointAngle = -Math.PI / 2 + point * Math.PI / 4;
          const pointRadius = point % 2 === 0 ? design.orbitals.size : design.orbitals.size * 0.3;
          const pointX = Math.cos(pointAngle) * pointRadius;
          const pointY = Math.sin(pointAngle) * pointRadius;
          if (point === 0) context.moveTo(pointX, pointY);
          else context.lineTo(pointX, pointY);
        }
        context.closePath();
        context.fill();
      }
      context.restore();
    }
  }
  context.restore();
}

function drawPopstarProjectile(skin, bullet) {
  const design = skin.popstar;
  const colors = design.spawnParticles.colors;
  const tailLength = Math.min(56, design.trailLength * 0.38);
  const segmentCount = 14;
  const baseAlpha = context.globalAlpha;
  context.save();
  context.lineCap = "round";
  context.shadowColor = design.colors.glow;
  context.shadowBlur = settings.quality === "minimum" ? 0 : 8;
  for (const side of [-1, 1]) {
    context.strokeStyle = side < 0 ? design.colors.primary : design.colors.secondary;
    context.globalAlpha = baseAlpha * (side < 0 ? 0.82 : 0.7);
    context.lineWidth = Math.max(1, design.trailWidth * 0.34);
    context.beginPath();
    for (let segment = 0; segment <= segmentCount; segment++) {
      const progress = segment / segmentCount;
      const offset = progress * tailLength;
      const wave = Math.sin(offset * design.waveFrequency + game.elapsed * 7 + side) *
        design.waveAmplitude * 0.45;
      const pointX = bullet.x + side * design.trailWidth * 0.34 + wave;
      const pointY = bullet.y + offset;
      if (segment === 0) context.moveTo(pointX, pointY);
      else context.lineTo(pointX, pointY);
    }
    context.stroke();
  }
  context.globalAlpha = baseAlpha;
  context.fillStyle = design.colors.primary;
  context.strokeStyle = design.colors.core;
  context.lineWidth = 1.2;
  context.beginPath();
  if (design.headShape === "music_beat_orb") {
    context.arc(bullet.x, bullet.y - 3, design.headRadius, 0, Math.PI * 2);
  } else if (design.headShape === "prism_diamond") {
    context.moveTo(bullet.x, bullet.y - design.headRadius);
    context.lineTo(bullet.x + design.headRadius * 0.75, bullet.y - 3);
    context.lineTo(bullet.x, bullet.y + design.headRadius - 3);
    context.lineTo(bullet.x - design.headRadius * 0.75, bullet.y - 3);
    context.closePath();
  } else {
    for (let point = 0; point < 8; point++) {
      const angle = -Math.PI / 2 + point * Math.PI / 4;
      const radius = point % 2 === 0 ? design.headRadius : design.headRadius * 0.32;
      const pointX = bullet.x + Math.cos(angle) * radius;
      const pointY = bullet.y - 3 + Math.sin(angle) * radius;
      if (point === 0) context.moveTo(pointX, pointY);
      else context.lineTo(pointX, pointY);
    }
    context.closePath();
  }
  context.fill();
  context.stroke();
  if (design.spawnParticles.enabled && settings.quality !== "minimum") {
    const particleCount = Math.max(1, Math.round(design.spawnParticles.rate * 3));
    for (let particle = 0; particle < particleCount; particle++) {
      const phase = game.elapsed * 3 + particle * Math.PI * 2 / particleCount;
      const particleY = bullet.y + 8 + (particle % 3) * 11;
      context.fillStyle = colors[particle % colors.length];
      context.beginPath();
      context.arc(
        bullet.x + Math.sin(phase) * design.waveAmplitude * 1.5,
        particleY,
        particle % 2 ? 1 : 1.5,
        0,
        Math.PI * 2
      );
      context.fill();
    }
  }
  context.restore();
}

function drawGame() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = game.eventArena?.fundoHex || "#080714";
  context.fillRect(0, 0, canvas.width, canvas.height);
  if (game.eventArena?.particula === "neve") {
    context.fillStyle = "rgba(240, 255, 246, .78)";
    for (const star of game.stars) {
      context.beginPath();
      context.arc(star.x, star.y, 1 + star.speed / 60, 0, Math.PI * 2);
      context.fill();
    }
  } else {
    context.fillStyle = "rgba(224, 232, 255, .7)";
    for (const star of game.stars) context.fillRect(star.x, star.y, 1.5, 1.5);
  }
  drawArenaEvents();
  drawBossTelegraph();
  const shipSkin = selectedSkin("ship");
  context.save();
  const reviveBlink = game.reviveInvulnerabilityUntil > game.elapsed &&
    Math.floor(game.elapsed * 8) % 2 === 0;
  context.globalAlpha = (shipSkin.opacity ?? 1) * (reviveBlink ? 0.28 : 1);
  context.shadowBlur = settings.quality === "minimum" ? 0 : 12;
  context.shadowColor = shipSkin.color;
  context.strokeStyle = shipSkin.color;
  context.lineWidth = 2;
  if (shipSkin.artwork) {
    drawSkinArtwork(shipSkin.artwork, game.player.x, game.player.y, 0.72);
  } else if (shipSkin.shape === "popstar-ship") {
    drawPopstarShipSkin(shipSkin);
  } else if (["planet-orb", "earth-orb", "sun-orb", "brown-dwarf", "saturn-orb", "uranus-orb", "neptune-orb"].includes(shipSkin.shape)) {
    const radius = shipSkin.shape === "brown-dwarf" ? 15 : shipSkin.shape === "sun-orb" ? 12 : 13;
    if (shipSkin.shape === "sun-orb") {
      context.save();
      context.translate(game.player.x, game.player.y);
      if (settings.quality !== "minimum") context.rotate(game.elapsed * 0.18);
      context.strokeStyle = shipSkin.accentColor;
      context.lineWidth = 2;
      for (let ray = 0; ray < 12; ray++) {
        const angle = ray * Math.PI / 6;
        context.beginPath();
        context.moveTo(Math.cos(angle) * 15, Math.sin(angle) * 15);
        context.lineTo(Math.cos(angle) * 19, Math.sin(angle) * 19);
        context.stroke();
      }
      context.restore();
    }
    drawPlanetSkin(shipSkin, game.player.x, game.player.y, radius);
  } else if (shipSkin.shape === "moon-pair") {
    context.fillStyle = shipSkin.color;
    context.beginPath();
    context.arc(game.player.x - 5, game.player.y + 1, 10, 0, Math.PI * 2);
    context.arc(game.player.x + 9, game.player.y - 4, 6, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = shipSkin.accentColor || "#fff";
    context.stroke();
  } else if (shipSkin.shape === "christmas-ornament") {
    context.fillStyle = shipSkin.color;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 13, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#fff4d6";
    context.stroke();
    context.fillStyle = "#d5b66e";
    context.fillRect(game.player.x - 4, game.player.y - 17, 8, 5);
    context.strokeStyle = "#fff4d6";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(game.player.x - 12, game.player.y - 3);
    context.lineTo(game.player.x + 12, game.player.y - 3);
    context.stroke();
  } else if (shipSkin.shape === "betelgeuse-orb") {
    const pulse = settings.quality === "minimum" ? 1 : 0.92 + Math.sin(game.elapsed * 3.8) * 0.08;
    const radius = 13 * pulse;
    context.save();
    context.translate(game.player.x, game.player.y);
    context.shadowBlur = settings.quality === "minimum" ? 0 : 18;
    context.shadowColor = "#7f1d1d";
    const corona = context.createRadialGradient(0, 0, radius * 0.55, 0, 0, radius * 1.75);
    corona.addColorStop(0, "rgba(249,87,22,0.82)");
    corona.addColorStop(0.55, "rgba(127,29,29,0.55)");
    corona.addColorStop(1, "rgba(127,29,29,0)");
    context.fillStyle = corona;
    context.beginPath();
    context.arc(0, 0, radius * 1.75, 0, Math.PI * 2);
    context.fill();

    context.shadowBlur = settings.quality === "minimum" ? 0 : 10;
    context.shadowColor = "#f95716";
    context.beginPath();
    for (let point = 0; point <= 48; point++) {
      const angle = point / 48 * Math.PI * 2;
      const deformation = 1 + Math.sin(angle * 5 + 651) * 0.06 +
        Math.sin(angle * 9 + 651 * 0.5) * 0.025;
      const px = Math.cos(angle) * radius * deformation;
      const py = Math.sin(angle) * radius * deformation;
      if (point === 0) context.moveTo(px, py);
      else context.lineTo(px, py);
    }
    context.closePath();
    const photosphere = context.createRadialGradient(-4, -5, 1, 0, 0, radius);
    photosphere.addColorStop(0, "#fff3b0");
    photosphere.addColorStop(0.55, "#f95716");
    photosphere.addColorStop(1, "#7f1d1d");
    context.fillStyle = photosphere;
    context.fill();
    context.lineWidth = 1.5;
    context.strokeStyle = "#fff3b0";
    context.stroke();

    context.shadowBlur = 0;
    context.globalAlpha = 0.34;
    context.fillStyle = "#7f1d1d";
    context.beginPath();
    context.arc(-3, -1, 4.2, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.arc(5, 4, 3.1, 0, Math.PI * 2);
    context.fill();
    context.globalAlpha = 1;
    context.restore();
  } else if (shipSkin.shape === "fire-orb") {
      const flicker = settings.quality === "minimum" ? 0 : Math.sin(game.elapsed * 16) * 2;
      context.fillStyle = shipSkin.color;
      context.beginPath();
      context.arc(game.player.x, game.player.y, 12, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = shipSkin.accentColor;
      context.stroke();
      context.fillStyle = "#fff2a1";
      context.beginPath();
      context.moveTo(game.player.x, game.player.y - 20 - flicker);
      context.lineTo(game.player.x + 6, game.player.y - 8);
      context.lineTo(game.player.x - 6, game.player.y - 8);
      context.closePath();
      context.fill();
  } else if (shipSkin.shape === "frost-crystal") {
    context.fillStyle = shipSkin.color;
    context.beginPath();
    context.moveTo(game.player.x, game.player.y - 18);
    context.lineTo(game.player.x + 12, game.player.y - 5);
    context.lineTo(game.player.x + 8, game.player.y + 12);
    context.lineTo(game.player.x - 8, game.player.y + 12);
    context.lineTo(game.player.x - 12, game.player.y - 5);
    context.closePath();
    context.fill();
    context.strokeStyle = shipSkin.accentColor;
    context.stroke();
    context.beginPath();
    context.moveTo(game.player.x, game.player.y - 12);
    context.lineTo(game.player.x, game.player.y + 9);
    context.moveTo(game.player.x - 7, game.player.y - 3);
    context.lineTo(game.player.x + 7, game.player.y + 5);
    context.stroke();
  } else if (shipSkin.shape === "ice-crystal") {
    context.fillStyle = shipSkin.color;
    context.beginPath();
    context.moveTo(game.player.x, game.player.y - 18);
    context.lineTo(game.player.x + 13, game.player.y - 3);
    context.lineTo(game.player.x + 8, game.player.y + 13);
    context.lineTo(game.player.x - 8, game.player.y + 13);
    context.lineTo(game.player.x - 13, game.player.y - 3);
    context.closePath();
    context.fill();
    context.strokeStyle = shipSkin.accentColor;
    context.stroke();
    context.beginPath();
    context.moveTo(game.player.x, game.player.y - 12);
    context.lineTo(game.player.x, game.player.y + 9);
    context.moveTo(game.player.x - 8, game.player.y - 3);
    context.lineTo(game.player.x + 8, game.player.y + 5);
    context.stroke();
  } else if (shipSkin.shape === "christmas-diamond") {
    context.fillStyle = shipSkin.color;
    context.beginPath();
    context.moveTo(game.player.x, game.player.y - 17);
    context.lineTo(game.player.x + 12, game.player.y);
    context.lineTo(game.player.x, game.player.y + 17);
    context.lineTo(game.player.x - 12, game.player.y);
    context.closePath();
    context.fill();
    context.strokeStyle = shipSkin.accentColor;
    context.stroke();
    context.beginPath();
    context.moveTo(game.player.x - 7, game.player.y - 7);
    context.lineTo(game.player.x + 7, game.player.y + 7);
    context.stroke();
  } else if (shipSkin.shape === "new-year-orb") {
    context.fillStyle = shipSkin.color;
    context.shadowColor = shipSkin.color;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 13;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 14, 0, Math.PI * 2);
    context.fill();
    context.shadowBlur = 0;
    context.strokeStyle = shipSkin.accentColor;
    context.lineWidth = 1.5;
    context.stroke();
    context.font = "6px monospace";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.lineWidth = 0.6;
    context.strokeText("2027", game.player.x, game.player.y + 1);
  } else if (shipSkin.shape === "void-orb") {
    context.fillStyle = shipSkin.color;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 13, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = shipSkin.accentColor;
    context.lineWidth = 3;
    context.stroke();
    context.beginPath();
    context.arc(game.player.x, game.player.y, 7, 0, Math.PI * 2);
    context.stroke();
  } else if (shipSkin.shape === "explosive-orb") {
    const pulse = settings.quality === "minimum" ? 0 : (1 + Math.sin(game.elapsed * 18)) / 2;
    context.fillStyle = shipSkin.color;
    context.shadowColor = shipSkin.accentColor;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 7 + pulse * 17;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 10 + pulse * 3, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = shipSkin.accentColor;
    context.lineWidth = 2;
    context.stroke();
    context.fillStyle = "#fff3c4";
    context.beginPath();
    context.arc(game.player.x, game.player.y, 3 + pulse * 2, 0, Math.PI * 2);
    context.fill();
  } else if (shipSkin.shape === "void-neon") {
    const pulse = settings.quality === "minimum" ? 0 : (1 + Math.sin(game.elapsed * 1.3)) / 2;
    context.shadowColor = "#ffd45c";
    context.shadowBlur = settings.quality === "minimum" ? 0 : 7 + pulse * 8;
    context.fillStyle = shipSkin.color;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 13, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#ffd45c";
    context.stroke();
    context.beginPath();
    context.moveTo(game.player.x + 2, game.player.y - 8);
    context.lineTo(game.player.x - 4, game.player.y + 1);
    context.lineTo(game.player.x, game.player.y + 1);
    context.lineTo(game.player.x - 2, game.player.y + 8);
    context.lineTo(game.player.x + 5, game.player.y - 2);
    context.lineTo(game.player.x + 1, game.player.y - 2);
    context.closePath();
    context.fillStyle = shipSkin.accentColor || "#bf72ff";
    context.shadowColor = shipSkin.accentColor || "#bf72ff";
    context.fill();
  } else if (shipSkin.shape === "christmas-tree") {
    const treeLevel = shipSkin.treeLevel || 1;
    context.fillStyle = treeLevel === 3 ? "#32eaff" : "#35d56a";
    context.strokeStyle = treeLevel === 3 ? "#b9f4ff" : "#a8ffd0";
    context.shadowColor = treeLevel === 3 ? "#62f7ff" : "#35d56a";
    context.shadowBlur = settings.quality === "minimum" ? 0 : treeLevel === 3 ? 17 : 9;
    const branches = treeLevel === 1 ? 1 : treeLevel === 2 ? 2 : 3;
    for (let index = 0; index < branches; index++) {
      const top = game.player.y - 17 + index * 6;
      const halfWidth = 7 + index * (treeLevel === 1 ? 0 : 4);
      context.beginPath();
      context.moveTo(game.player.x, top - 4);
      context.lineTo(game.player.x + halfWidth, top + 8);
      context.lineTo(game.player.x - halfWidth, top + 8);
      context.closePath();
      context.fill();
      context.stroke();
    }
    context.fillStyle = "#ffd45c";
    context.fillRect(game.player.x - 2, game.player.y + 9, 4, 7);
    if (treeLevel > 1) {
      context.fillStyle = treeLevel === 3 ? "#fff" : "#ff536b";
      context.beginPath();
      context.arc(game.player.x, game.player.y - 14, 2.5, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#ffd45c";
      context.beginPath();
      context.arc(game.player.x - 6, game.player.y + 1, 2, 0, Math.PI * 2);
      context.arc(game.player.x + 6, game.player.y + 1, 2, 0, Math.PI * 2);
      context.fill();
    }
  } else if (shipSkin.shape === "white-neon") {
    context.fillStyle = "#f8fbff";
    context.shadowColor = shipSkin.accentColor || "#78f5ff";
    context.shadowBlur = settings.quality === "minimum" ? 0 : 18;
    context.beginPath();
    context.moveTo(game.player.x, game.player.y - 17);
    context.lineTo(game.player.x + 14, game.player.y + 13);
    context.lineTo(game.player.x, game.player.y + 7);
    context.lineTo(game.player.x - 14, game.player.y + 13);
    context.closePath();
    context.fill();
    context.strokeStyle = shipSkin.accentColor || "#78f5ff";
    context.stroke();
  } else {
    context.beginPath();
    if (shipSkin.shape === "star") {
      context.fillStyle = shipSkin.color;
      context.strokeStyle = shipSkin.accentColor || "#fff3b0";
      for (let point = 0; point < 10; point++) {
        const angle = -Math.PI / 2 + point * Math.PI / 5;
        const radius = point % 2 === 0 ? 17 : 8;
        const x = game.player.x + Math.cos(angle) * radius;
        const y = game.player.y + Math.sin(angle) * radius;
        if (point === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.closePath();
      context.fill();
      context.stroke();
    } else if (shipSkin.shape === "diamond") {
      context.moveTo(game.player.x, game.player.y - 17);
      context.lineTo(game.player.x + 13, game.player.y);
      context.lineTo(game.player.x, game.player.y + 17);
      context.lineTo(game.player.x - 13, game.player.y);
    } else {
      context.moveTo(game.player.x, game.player.y - 17);
      context.lineTo(game.player.x + (shipSkin.shape === "triangle-wide" ? 17 : 13), game.player.y + 13);
      context.lineTo(game.player.x, game.player.y + 7);
      context.lineTo(game.player.x - (shipSkin.shape === "triangle-wide" ? 17 : 13), game.player.y + 13);
    }
    if (shipSkin.shape !== "star") {
      context.closePath();
      context.stroke();
    }
  }
  if (game.eventArena) {
    context.save();
    context.globalAlpha = 0.8;
    context.strokeStyle = game.eventArena.corNave;
    context.shadowColor = game.eventArena.corNave;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 8;
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 22, Math.PI * 1.12, Math.PI * 1.88);
    context.stroke();
    context.restore();
  }
  if (game.shieldHp > 0 || game.invulnerableUntil > game.elapsed) {
    context.save();
    context.globalAlpha = selectedSkin("shield").opacity ?? 1;
    drawShield();
    context.restore();
  }
  context.restore();
  drawPlayerLifeBar();

  if (game.iceFrozenUntil > game.elapsed) {
    const remaining = (game.iceFrozenUntil - game.elapsed) / 50;
    context.fillStyle = "rgba(167, 237, 255, .3)";
    context.fillRect(game.player.x - 24, game.player.y + 21, 48, 4);
    context.fillStyle = "#a7edff";
    context.fillRect(game.player.x - 24, game.player.y + 21, 48 * remaining, 4);
  }

  const shotSkin = selectedSkin("shot");
  context.save();
  context.globalAlpha = shotSkin.opacity ?? 1;
  context.strokeStyle = shotSkin.color;
  context.shadowColor = shotSkin.color;
  context.shadowBlur = settings.quality === "minimum" ? 0 : 9;
  context.lineCap = "round";
  for (const bullet of game.bullets) {
    if (bullet.firework || shotSkin.shape === "fireworks") {
      context.save();
      context.fillStyle = shotSkin.color;
      context.shadowColor = shotSkin.accentColor || "#ffd45c";
      context.shadowBlur = settings.quality === "minimum" ? 0 : 10;
      context.beginPath();
      context.arc(bullet.x, bullet.y - 3, 3, 0, Math.PI * 2);
      context.fill();
      context.restore();
      continue;
    }
    if (shotSkin.shape === "leaf-cluster") {
      context.save();
      context.shadowBlur = settings.quality === "minimum" ? 0 : 7;
      context.shadowColor = shotSkin.color;
      const leaves = [
        { x: -3, y: -3, angle: -0.5 },
        { x: 3, y: -5, angle: 0.5 },
        { x: 0, y: -9, angle: 0 }
      ];
      for (const leaf of leaves) {
        context.save();
        context.translate(bullet.x + leaf.x, bullet.y + leaf.y);
        context.rotate(leaf.angle);
        context.fillStyle = shotSkin.color;
        context.strokeStyle = shotSkin.accentColor || "#ffe6a5";
        context.lineWidth = 0.7;
        context.beginPath();
        context.moveTo(0, 5);
        context.bezierCurveTo(-5, 2, -4, -5, 0, -7);
        context.bezierCurveTo(4, -5, 5, 2, 0, 5);
        context.closePath();
        context.fill();
        context.stroke();
        context.beginPath();
        context.moveTo(0, 4);
        context.lineTo(0, -5);
        context.stroke();
        context.restore();
      }
      context.fillStyle = shotSkin.accentColor || "#ff536b";
      for (const berry of [{ x: -4, y: 1 }, { x: 4, y: 0 }]) {
        context.beginPath();
        context.arc(bullet.x + berry.x, bullet.y + berry.y, 1.5, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
      continue;
    }
    if (shotSkin.shape === "popstar-projectile") {
      drawPopstarProjectile(shotSkin, bullet);
      continue;
    }
    if (shotSkin.shape === "radio-wave") {
      context.save();
      context.strokeStyle = shotSkin.color;
      context.shadowColor = shotSkin.accentColor || shotSkin.color;
      context.shadowBlur = settings.quality === "minimum" ? 0 : 7;
      context.lineWidth = 2;
      context.beginPath();
      context.ellipse(bullet.x, bullet.y - 5, bullet.radius || 5, Math.max(2, (bullet.radius || 5) * 0.55), 0, 0, Math.PI * 2);
      context.stroke();
      context.restore();
      continue;
    }
    if (shotSkin.shape === "solar-jets") {
      context.lineWidth = 3;
      for (const offset of [-3, 3]) {
        context.beginPath();
        context.moveTo(bullet.x + offset, bullet.y);
        context.lineTo(bullet.x + offset, bullet.y - 13);
        context.stroke();
      }
      continue;
    }
    if (["stone", "ice-stones", "diamond-shot", "asteroid"].includes(shotSkin.shape)) {
      context.fillStyle = shotSkin.color;
      context.beginPath();
      if (shotSkin.shape === "diamond-shot") {
        context.moveTo(bullet.x, bullet.y - 8);
        context.lineTo(bullet.x + 5, bullet.y - 3);
        context.lineTo(bullet.x, bullet.y + 2);
        context.lineTo(bullet.x - 5, bullet.y - 3);
      } else {
        context.moveTo(bullet.x, bullet.y - 8);
        context.lineTo(bullet.x + 4, bullet.y - 3);
        context.lineTo(bullet.x + 2, bullet.y + 2);
        context.lineTo(bullet.x - 4, bullet.y);
      }
      context.closePath();
      context.fill();
      if (shotSkin.accentColor) {
        context.strokeStyle = shotSkin.accentColor;
        context.stroke();
      }
      continue;
    }
    if (shotSkin.shape === "led") {
      context.fillStyle = shotSkin.color;
      for (let point = 0; point < 3; point++) {
        context.beginPath();
        context.arc(bullet.x, bullet.y - point * 5, 2, 0, Math.PI * 2);
        context.fill();
      }
      continue;
    }
    if (shotSkin.shape === "candy-cane") {
      context.lineCap = "round";
      context.lineWidth = 5;
      context.strokeStyle = "#fff4e8";
      context.beginPath();
      context.moveTo(bullet.x, bullet.y);
      context.lineTo(bullet.x, bullet.y - 13);
      context.stroke();
      context.lineWidth = 2;
      context.strokeStyle = "#ff536b";
      for (let stripe = 0; stripe < 3; stripe++) {
        const stripeY = bullet.y - 2 - stripe * 4;
        context.beginPath();
        context.moveTo(bullet.x - 2, stripeY);
        context.lineTo(bullet.x + 2, stripeY - 2);
        context.stroke();
      }
      continue;
    }
    if (shotSkin.shape === "star") {
      context.fillStyle = shotSkin.color;
      context.beginPath();
      for (let point = 0; point < 10; point++) {
        const angle = -Math.PI / 2 + point * Math.PI / 5;
        const radius = point % 2 === 0 ? 6 : 2.8;
        const x = bullet.x + Math.cos(angle) * radius;
        const y = bullet.y + Math.sin(angle) * radius;
        if (point === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.closePath();
      context.fill();
      continue;
    }
    if (shotSkin.shape === "frost-shard") {
      context.fillStyle = shotSkin.color;
      context.beginPath();
      context.moveTo(bullet.x, bullet.y - 8);
      context.lineTo(bullet.x + 4, bullet.y - 2);
      context.lineTo(bullet.x + 2, bullet.y + 3);
      context.lineTo(bullet.x - 2, bullet.y + 3);
      context.lineTo(bullet.x - 4, bullet.y - 2);
      context.closePath();
      context.fill();
      context.stroke();
      continue;
    }
    context.lineWidth = shotSkin.shape === "line-thin" ? 1 : shotSkin.shape === "line-wide" ? 4 : 2;
    context.beginPath();
    context.moveTo(bullet.x, bullet.y);
    context.lineTo(bullet.x, bullet.y - 12);
    context.stroke();
    if (shotSkin.shape === "double-line") {
      context.beginPath();
      context.moveTo(bullet.x + 4, bullet.y);
      context.lineTo(bullet.x + 4, bullet.y - 12);
      context.stroke();
    }
  }
  context.restore();

  context.save();
  context.shadowBlur = settings.quality === "minimum" ? 0 : 13;
  context.lineWidth = 2;
  for (const bullet of game.enemyBullets) {
    const color = bullet.color || "#ff344f";
    context.strokeStyle = color;
    context.fillStyle = color;
    context.shadowColor = color;
    if (bullet.telegraphRemaining > 0) {
      const angle = Math.atan2(bullet.vy, bullet.vx);
      context.save();
      context.globalAlpha = 0.42;
      context.setLineDash([6, 6]);
      context.beginPath();
      context.moveTo(bullet.x, bullet.y);
      context.lineTo(bullet.x + Math.cos(angle) * 520, bullet.y + Math.sin(angle) * 520);
      context.stroke();
      context.restore();
      continue;
    }
    if (bullet.shape === "explosive") {
      context.beginPath();
      for (let point = 0; point < 8; point++) {
        const angle = point * Math.PI / 4;
        const x = bullet.x + Math.cos(angle) * 7;
        const y = bullet.y + Math.sin(angle) * 7;
        if (point === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.closePath();
      context.fill();
      context.stroke();
      continue;
    }
    if (bullet.shape === "laser") {
      const angle = Math.atan2(bullet.vy, bullet.vx);
      const halfLength = 14;
      context.save();
      context.lineCap = "round";
      context.lineWidth = 5;
      context.globalAlpha = 0.45;
      context.beginPath();
      context.moveTo(
        bullet.x - Math.cos(angle) * halfLength,
        bullet.y - Math.sin(angle) * halfLength
      );
      context.lineTo(
        bullet.x + Math.cos(angle) * halfLength,
        bullet.y + Math.sin(angle) * halfLength
      );
      context.stroke();
      context.globalAlpha = 1;
      context.lineWidth = 2;
      context.stroke();
      context.restore();
      continue;
    }
    context.beginPath();
    if (bullet.shape === "diamond") {
      context.moveTo(bullet.x, bullet.y - 6);
      context.lineTo(bullet.x + 5, bullet.y);
      context.lineTo(bullet.x, bullet.y + 6);
      context.lineTo(bullet.x - 5, bullet.y);
      context.closePath();
    } else if (bullet.shape === "square") {
      context.rect(bullet.x - 4, bullet.y - 4, 8, 8);
    } else {
      context.arc(bullet.x, bullet.y, 5, 0, Math.PI * 2);
    }
    context.fill();
    context.stroke();
  }
  context.restore();

  if (game.boss) drawBoss();

  context.save();
  const snowEnemies = game.eventId === "natal-2026";
  const themedEnemies = game.eventArena;
  context.strokeStyle = themedEnemies?.corInimigo || (snowEnemies ? "#f5fbff" : "#ff354f");
  context.shadowColor = themedEnemies?.corInimigo || (snowEnemies ? "#b9f4ff" : "#ff354f");
  context.shadowBlur = settings.quality === "minimum" ? 0 : snowEnemies ? 15 : 12;
  context.lineWidth = 2;
  for (const target of game.trainingTargets) {
    const color = game.elapsed < target.flashUntil ? "#ffffff" : "#31eaff";
    context.strokeStyle = color;
    context.shadowColor = color;
    context.beginPath();
    context.arc(target.x, target.y, 13, 0, Math.PI * 2);
    context.stroke();
    context.beginPath();
    context.moveTo(target.x - 19, target.y);
    context.lineTo(target.x - 8, target.y);
    context.moveTo(target.x + 8, target.y);
    context.lineTo(target.x + 19, target.y);
    context.moveTo(target.x, target.y - 19);
    context.lineTo(target.x, target.y - 8);
    context.moveTo(target.x, target.y + 8);
    context.lineTo(target.x, target.y + 19);
    context.stroke();
  }
  for (const enemy of game.enemies) {
    if (enemy.type === "kamikaze") {
      drawKamikaze(enemy);
      continue;
    }
    if (snowEnemies) {
      context.fillStyle = "rgba(255, 255, 255, .16)";
      context.fillRect(enemy.x - 12, enemy.y - 12, 24, 24);
    } else if (themedEnemies) {
      context.save();
      context.globalAlpha = 0.22;
      context.fillStyle = themedEnemies.corInimigo;
      context.fillRect(enemy.x - 12, enemy.y - 12, 24, 24);
      context.restore();
    }
    context.strokeRect(enemy.x - 12, enemy.y - 12, 24, 24);
  }
  context.restore();

  if (game.boss?.guards.length) {
    context.save();
    context.strokeStyle = "#c5c7d0";
    context.shadowColor = "#c5c7d0";
    context.shadowBlur = settings.quality === "minimum" ? 0 : 8;
    context.lineWidth = 2;
    context.font = "7px 'Press Start 2P', monospace";
    context.textAlign = "center";
    for (const guardian of game.boss.guards) {
      context.strokeRect(guardian.x - 11, guardian.y - 11, 22, 22);
      context.fillStyle = "#c5c7d0";
      context.fillText(String(guardian.health), guardian.x, guardian.y - 16);
    }
    context.restore();
  }

  context.save();
  context.font = "12px 'Press Start 2P', monospace";
  context.textAlign = "center";
  for (const powerUp of game.powerUps) {
    if (powerUp.type === "diamond-token") {
      const pulse = settings.quality === "minimum" ? 1 : 0.8 + Math.sin(game.elapsed * 8) * 0.2;
      context.save();
      context.globalAlpha = pulse;
      context.strokeStyle = "#e7c2ff";
      context.fillStyle = "#9c4dff";
      context.shadowColor = "#bf72ff";
      context.shadowBlur = settings.quality === "minimum" ? 0 : 14;
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(powerUp.x, powerUp.y - 12);
      context.lineTo(powerUp.x + 10, powerUp.y);
      context.lineTo(powerUp.x, powerUp.y + 12);
      context.lineTo(powerUp.x - 10, powerUp.y);
      context.closePath();
      context.fill();
      context.stroke();
      context.shadowBlur = 0;
      context.fillStyle = "#fff";
      context.font = "5px 'Press Start 2P', monospace";
      context.textBaseline = "middle";
      context.fillText("10", powerUp.x, powerUp.y + 1);
      context.restore();
      continue;
    }
    if (powerUp.type === "pass-token" || powerUp.type === "frost-token") {
      const pulse = settings.quality === "minimum" ? 1 : 0.75 + Math.sin(game.elapsed * 7) * 0.25;
      context.save();
      context.globalAlpha = pulse;
      context.strokeStyle = powerUp.type === "frost-token" ? "#f8fbff" : "#ffe6a5";
      context.fillStyle = powerUp.type === "frost-token" ? "#b9f4ff" : "#b9f4ff";
      context.shadowColor = "#62f7ff";
      context.shadowBlur = settings.quality === "minimum" ? 0 : 13;
      context.lineWidth = 2;
      if (powerUp.type === "frost-token") {
        context.beginPath();
        context.moveTo(powerUp.x, powerUp.y - 11);
        context.lineTo(powerUp.x + 8, powerUp.y - 3);
        context.lineTo(powerUp.x + 5, powerUp.y + 9);
        context.lineTo(powerUp.x - 5, powerUp.y + 9);
        context.lineTo(powerUp.x - 8, powerUp.y - 3);
        context.closePath();
        context.fill();
        context.stroke();
        context.beginPath();
        context.moveTo(powerUp.x, powerUp.y - 6);
        context.lineTo(powerUp.x, powerUp.y + 6);
        context.moveTo(powerUp.x - 4, powerUp.y - 2);
        context.lineTo(powerUp.x + 4, powerUp.y + 3);
        context.stroke();
      } else {
        context.beginPath();
        context.arc(powerUp.x, powerUp.y, 11, 0, Math.PI * 2);
        context.fill();
        context.stroke();
      }
      if (powerUp.type === "pass-token" && powerUp.tokenStyle === "snowflake") {
        context.font = "15px sans-serif";
        context.fillStyle = "#453768";
        context.fillText("❄", powerUp.x, powerUp.y + 5);
      } else if (powerUp.type === "pass-token") {
        context.strokeStyle = "#55525e";
        context.beginPath();
        context.moveTo(powerUp.x - 7, powerUp.y);
        context.lineTo(powerUp.x + 7, powerUp.y);
        context.stroke();
        ["#55f28a", "#ffe15a", "#ff536b", "#51cfff"].forEach((color, index) => {
          context.fillStyle = color;
          context.beginPath();
          context.arc(powerUp.x - 6 + index * 4, powerUp.y, 1.8, 0, Math.PI * 2);
          context.fill();
        });
      }
      context.restore();
      context.font = "12px 'Press Start 2P', monospace";
      continue;
    }
    const powerUpColors = {
      shield: selectedSkin("shield").color,
      triple: "#ffcf57",
      regeneration: "#55f28a",
      "temporal-distortion": "#bd54ff",
      titanic: "#31eaff"
    };
    const powerUpIcons = {
      shield: language === "pt-BR" ? "E" : "S",
      triple: "3",
      regeneration: "+",
      "temporal-distortion": "D",
      titanic: "NT"
    };
    const color = powerUpColors[powerUp.type] || "#ffcf57";
    context.strokeStyle = color;
    context.shadowColor = color;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 10;
    context.lineWidth = 2;
    context.strokeRect(powerUp.x - 10, powerUp.y - 10, 20, 20);
    context.fillStyle = color;
    context.fillText(powerUpIcons[powerUp.type] || "?", powerUp.x, powerUp.y + 4);
  }
  context.restore();
  if (settings.quality !== "minimum") {
    for (const particle of game.particles) {
      context.globalAlpha = Math.max(0, particle.life / particle.maxLife);
      context.fillStyle = particle.color;
      context.fillRect(particle.x, particle.y, 3, 3);
    }
    context.globalAlpha = 1;
  }
  if (game.abilityFlashUntil > game.elapsed) {
    context.globalAlpha = Math.min(1, (game.abilityFlashUntil - game.elapsed) / 0.18);
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.globalAlpha = 1;
  }
}

function drawBoss() {
  const boss = game.boss;
  if (!boss || boss.phase === "arriving") return;
  context.save();
  context.lineWidth = 4;
  context.beginPath();
  if (boss.id === "hexagon") {
    for (let index = 0; index < 6; index++) {
      const angle = Math.PI / 3 * index - Math.PI / 6;
      const x = boss.x + Math.cos(angle) * 44;
      const y = boss.y + Math.sin(angle) * 38;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
  } else if (boss.id === "solar") {
    for (let index = 0; index < 16; index++) {
      const angle = index * Math.PI / 8 - Math.PI / 2;
      const radius = index % 2 === 0 ? 45 : 34;
      const x = boss.x + Math.cos(angle) * radius;
      const y = boss.y + Math.sin(angle) * radius;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
  } else if (boss.id === "prism") {
    context.moveTo(boss.x, boss.y - 44);
    context.lineTo(boss.x + 32, boss.y - 13);
    context.lineTo(boss.x + 24, boss.y + 22);
    context.lineTo(boss.x, boss.y + 42);
    context.lineTo(boss.x - 24, boss.y + 22);
    context.lineTo(boss.x - 32, boss.y - 13);
    context.closePath();
  } else if (boss.id === "demolition") {
    for (let index = 0; index < 10; index++) {
      const angle = index * Math.PI / 5 - Math.PI / 2;
      const radius = index % 2 === 0 ? 43 : 32;
      const x = boss.x + Math.cos(angle) * radius;
      const y = boss.y + Math.sin(angle) * radius;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
  } else if (boss.id === "yeti") {
    context.moveTo(boss.x - 37, boss.y - 8);
    context.bezierCurveTo(boss.x - 42, boss.y - 35, boss.x - 18, boss.y - 43, boss.x, boss.y - 37);
    context.bezierCurveTo(boss.x + 19, boss.y - 44, boss.x + 42, boss.y - 31, boss.x + 37, boss.y - 7);
    context.lineTo(boss.x + 31, boss.y + 25);
    context.bezierCurveTo(boss.x + 18, boss.y + 43, boss.x - 18, boss.y + 43, boss.x - 31, boss.y + 25);
    context.closePath();
  }
  if (boss.eventBoss) {
    context.save();
    context.clip();
    context.fillStyle = "#f8fbff";
    context.fillRect(boss.x - 52, boss.y - 48, 104, 96);
    context.strokeStyle = "#ef3340";
    context.lineWidth = 15;
    for (let offset = -110; offset <= 110; offset += 30) {
      context.beginPath();
      context.moveTo(boss.x + offset, boss.y - 58);
      context.lineTo(boss.x + offset + 62, boss.y + 58);
      context.stroke();
    }
    context.restore();
    context.strokeStyle = "#ffffff";
    context.shadowColor = "#b9f4ff";
    context.shadowBlur = settings.quality === "minimum" ? 0 : 18;
    context.stroke();
  } else if (boss.id === "void") {
    context.save();
    context.translate(boss.x, boss.y);
    context.rotate(game.elapsed * 0.22);
    context.fillStyle = boss.color;
    context.globalAlpha = 0.16;
    context.fillRect(-34, -34, 68, 68);
    context.globalAlpha = 1;
    context.strokeStyle = boss.color;
    context.shadowColor = boss.color;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 18;
    context.strokeRect(-34, -34, 68, 68);
    context.lineWidth = 2;
    context.strokeRect(-19, -19, 38, 38);
    context.restore();
  } else if (boss.id === "yeti") {
    context.fillStyle = boss.color;
    context.globalAlpha = 0.96;
    context.fill();
    context.globalAlpha = 1;
    context.strokeStyle = boss.accentColor;
    context.shadowColor = boss.accentColor;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 14;
    context.stroke();
    context.save();
    context.shadowBlur = 0;
    context.fillStyle = "#163c54";
    context.beginPath();
    context.arc(boss.x - 13, boss.y - 7, 3, 0, Math.PI * 2);
    context.arc(boss.x + 13, boss.y - 7, 3, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#dc2626";
    context.beginPath();
    context.moveTo(boss.x, boss.y - 1);
    context.lineTo(boss.x - 5, boss.y + 6);
    context.lineTo(boss.x + 5, boss.y + 6);
    context.closePath();
    context.fill();
    context.restore();
  } else {
    context.strokeStyle = boss.color;
    context.fillStyle = boss.color;
    context.globalAlpha = 0.16;
    context.fill();
    context.globalAlpha = 1;
    context.shadowColor = boss.color;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 18 + Math.sin(game.elapsed * 3) * 5;
    context.stroke();
    if (boss.id === "prism") {
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(boss.x, boss.y - 35);
      context.lineTo(boss.x, boss.y + 34);
      context.moveTo(boss.x - 23, boss.y - 9);
      context.lineTo(boss.x + 23, boss.y - 9);
      context.strokeStyle = boss.accentColor;
      context.stroke();
    }
  }
  context.font = "8px 'Press Start 2P', monospace";
  context.textAlign = "center";
  context.fillStyle = boss.eventBoss ? "#ef3340" : boss.accentColor;
  context.fillText(boss.eventBoss ? "NATAL" : boss.code, boss.x, boss.y + (boss.id === "yeti" ? 49 : 3));
  context.restore();
}

function drawKamikaze(enemy) {
  context.save();
  context.lineWidth = 2;
  context.textAlign = "center";
  context.textBaseline = "middle";
  if (enemy.state === "exploding") {
    const progress = 1 - enemy.explosionRemaining / KAMIKAZE_EXPLOSION_SECONDS;
    const radius = Math.max(2, KAMIKAZE_BLAST_RADIUS * progress);
    context.globalAlpha = Math.max(0, enemy.explosionRemaining / KAMIKAZE_EXPLOSION_SECONDS);
    context.strokeStyle = "#ff8c28";
    context.fillStyle = "rgba(255, 140, 40, .15)";
    context.shadowColor = "#ff6b22";
    context.shadowBlur = settings.quality === "minimum" ? 0 : 18;
    context.beginPath();
    context.arc(enemy.x, enemy.y, radius, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.beginPath();
    context.arc(enemy.x, enemy.y, radius * 0.62, 0, Math.PI * 2);
    context.stroke();
  } else {
    const arming = enemy.state === "arming";
    const pulse = arming && settings.quality !== "minimum"
      ? 0.65 + Math.sin(game.elapsed * 24) * 0.35
      : 1;
    context.globalAlpha = pulse;
    context.strokeStyle = arming ? "#ffd45c" : "#ff8c28";
    context.fillStyle = arming ? "#ff8c28" : "#ec6b1f";
    context.shadowColor = "#ff6b22";
    context.shadowBlur = settings.quality === "minimum" ? 0 : 12;
    if (arming) {
      context.beginPath();
      context.arc(enemy.x, enemy.y, KAMIKAZE_BLAST_RADIUS, 0, Math.PI * 2);
      context.stroke();
    }
    context.beginPath();
    context.arc(enemy.x, enemy.y, 10, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.fillStyle = "#fff1bd";
    context.beginPath();
    context.arc(enemy.x, enemy.y, 3, 0, Math.PI * 2);
    context.fill();
    if (arming) {
      context.shadowBlur = 0;
      context.fillStyle = "#fff";
      context.font = "8px 'Press Start 2P', monospace";
      context.fillText(String(Math.max(1, Math.ceil(enemy.fuseRemaining))), enemy.x, enemy.y - 18);
    }
  }
  context.restore();
}

function drawShield() {
  const shieldSkin = selectedSkin("shield");
  context.strokeStyle = shieldSkin.color;
  context.shadowColor = shieldSkin.color;
  if (game.eventArena?.escudo?.forma === "natal") {
    context.save();
    context.lineWidth = 2;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 9;
    context.strokeStyle = game.eventArena.corBorda;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 27, 0.18 * Math.PI, 0.82 * Math.PI);
    context.stroke();
    context.strokeStyle = game.eventArena.corSecundaria;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 27, 1.18 * Math.PI, 1.82 * Math.PI);
    context.stroke();
    context.lineWidth = 3;
    for (const side of [-1, 1]) {
      context.beginPath();
      context.moveTo(game.player.x + side * 20, game.player.y - 14);
      context.lineTo(game.player.x + side * 34, game.player.y - 22);
      context.lineTo(game.player.x + side * 37, game.player.y - 5);
      context.lineTo(game.player.x + side * 23, game.player.y + 5);
      context.stroke();
    }
    context.restore();
    return;
  }
  if (shieldSkin.artwork) {
    drawSkinArtwork(shieldSkin.artwork, game.player.x, game.player.y, 0.46,
      shieldSkin.id === "shield-lactea" ? "spiral-shield" : shieldSkin.artwork.mode);
    return;
  }
  if (shieldSkin.shape === "popstar-shield") {
    drawPopstarShield(shieldSkin);
    return;
  }
  if (shieldSkin.shape === "leaf-wreath") {
    context.save();
    context.translate(game.player.x, game.player.y);
    if (settings.quality !== "minimum") context.rotate(game.elapsed * 0.08);
    context.lineWidth = 1.5;
    context.strokeStyle = shieldSkin.accentColor;
    context.shadowColor = shieldSkin.color;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 11;
    context.beginPath();
    context.arc(0, 0, 26, 0, Math.PI * 2);
    context.stroke();
    for (let index = 0; index < 16; index += 1) {
      const angle = Math.PI * 2 * index / 16;
      const x = Math.cos(angle) * 20;
      const y = Math.sin(angle) * 20;
      context.save();
      context.translate(x, y);
      context.rotate(angle + Math.PI / 2);
      context.fillStyle = index % 2 === 0 ? shieldSkin.color : "#1b7c3d";
      context.strokeStyle = shieldSkin.accentColor;
      context.beginPath();
      context.moveTo(0, 8);
      context.bezierCurveTo(-7, 4, -6, -6, 0, -11);
      context.bezierCurveTo(6, -6, 7, 4, 0, 8);
      context.closePath();
      context.fill();
      context.stroke();
      context.lineWidth = 0.8;
      context.beginPath();
      context.moveTo(0, 6);
      context.lineTo(0, -8);
      context.moveTo(0, 1);
      context.lineTo(-3, -2);
      context.moveTo(0, -2);
      context.lineTo(3, -5);
      context.stroke();
      context.restore();

      if (index % 4 === 0) {
        context.fillStyle = "#ff536b";
        context.beginPath();
        context.arc(x * 0.77, y * 0.77, 2, 0, Math.PI * 2);
        context.fill();
      }
    }
    context.restore();
    return;
  }
  if (shieldSkin.shape === "moon-orbit" || shieldSkin.id === "shield-mars-moons") {
    const angle = game.elapsed * 0.9;
    const marsMoons = shieldSkin.id === "shield-mars-moons";
    context.save();
    context.strokeStyle = shieldSkin.color;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 8;
    context.lineWidth = 2;
    context.beginPath();
    context.ellipse(game.player.x, game.player.y, marsMoons ? 31 : 30, marsMoons ? 17 : 18, -0.25, 0, Math.PI * 2);
    context.stroke();
    const moons = marsMoons
      ? [
        { angle, radius: 4.5, color: shieldSkin.color },
        { angle: angle + Math.PI, radius: 3.2, color: shieldSkin.accentColor || "#e6c6a9" }
      ]
      : [{ angle, radius: 4.2, color: shieldSkin.accentColor || "#fff" }];
    for (const moon of moons) {
      const moonX = game.player.x + Math.cos(moon.angle) * (marsMoons ? 31 : 30);
      const moonY = game.player.y + Math.sin(moon.angle) * (marsMoons ? 17 : 18);
      if (!marsMoons) {
        drawMoonSphere(moonX, moonY, 6.4);
        continue;
      }
      const moonGradient = context.createRadialGradient(
        moonX - moon.radius * .3, moonY - moon.radius * .4, .2,
        moonX, moonY, moon.radius * 1.4
      );
      moonGradient.addColorStop(0, "#fff");
      moonGradient.addColorStop(.4, moon.color);
      moonGradient.addColorStop(1, "#372b2c");
      context.fillStyle = moonGradient;
      context.beginPath();
      context.arc(moonX, moonY, moon.radius, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "rgba(45,34,32,.32)";
      context.beginPath();
      context.arc(moonX + moon.radius * .25, moonY + moon.radius * .12, moon.radius * .2, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
    return;
  }
  if (shieldSkin.shape === "solar-crown") {
    context.save();
    context.strokeStyle = shieldSkin.color;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 12;
    context.lineWidth = 2;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 25, 0, Math.PI * 2);
    context.stroke();
    for (let ray = 0; ray < 16; ray++) {
      const angle = ray * Math.PI / 8 + (settings.quality === "minimum" ? 0 : game.elapsed * 0.12);
      context.beginPath();
      context.moveTo(game.player.x + Math.cos(angle) * 27, game.player.y + Math.sin(angle) * 27);
      context.lineTo(game.player.x + Math.cos(angle) * 32, game.player.y + Math.sin(angle) * 32);
      context.stroke();
    }
    context.restore();
    return;
  }
  if (shieldSkin.shape === "planet-rings") {
    const rotation = shieldSkin.id === "shield-uranus-ring" ? 0.65 : -0.35;
    context.save();
    context.shadowColor = shieldSkin.color;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 8;
    drawPlanetaryRing(shieldSkin, game.player.x, game.player.y, 31, 17, rotation);
    context.restore();
    return;
  }
  if (shieldSkin.shape === "satellite-ring") {
    context.save();
    context.translate(game.player.x, game.player.y);
    context.strokeStyle = shieldSkin.color;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 8;
    context.lineWidth = 2;
    context.beginPath();
    context.ellipse(0, 0, 30, 12, -0.35, 0, Math.PI * 2);
    context.stroke();
    for (let satellite = 0; satellite < 6; satellite++) {
      const angle = Math.PI * 2 * satellite / 6 + game.elapsed * 0.18;
      const x = Math.cos(angle) * 30;
      const y = Math.sin(angle) * 12;
      context.fillStyle = shieldSkin.accentColor || "#fff";
      context.fillRect(x - 2, y - 2, 4, 4);
    }
    context.restore();
    return;
  }
  if (shieldSkin.shape === "planet-glow") {
    context.save();
    context.strokeStyle = shieldSkin.color;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 18;
    context.lineWidth = 3;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 24, 0, Math.PI * 2);
    context.stroke();
    context.restore();
    return;
  }
  if (shieldSkin.shape === "new-era-ring") {
    const inscription = language === "pt-BR" ? "NOVA ERA" : "NEW ERA";
    context.save();
    context.lineWidth = 2;
    context.strokeStyle = shieldSkin.accentColor;
    context.shadowColor = shieldSkin.accentColor;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 10;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 26, 0, Math.PI * 2);
    context.stroke();
    context.strokeStyle = shieldSkin.color;
    context.shadowColor = shieldSkin.color;
    context.shadowBlur = settings.quality === "minimum" ? 0 : 8;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 21, 0, Math.PI * 2);
    context.stroke();
    context.font = "5px 'Press Start 2P', monospace";
    context.textAlign = "center";
    context.textBaseline = "middle";
    for (let index = 0; index < inscription.length; index++) {
      const angle = -Math.PI / 2 + Math.PI * 2 * index / inscription.length;
      context.save();
      context.translate(
        game.player.x + Math.cos(angle) * 23.5,
        game.player.y + Math.sin(angle) * 23.5
      );
      context.rotate(angle + Math.PI / 2);
      context.fillText(inscription[index], 0, 0);
      context.restore();
    }
    context.restore();
    return;
  }
  if (shieldSkin.shape === "frost-ring") {
    context.shadowBlur = settings.quality === "minimum" ? 0 : 8;
    context.lineWidth = 2;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 25, 0, Math.PI * 2);
    context.stroke();
    context.beginPath();
    context.arc(game.player.x, game.player.y, 20, 0, Math.PI * 2);
    context.stroke();
    return;
  }
  if (shieldSkin.shape === "gold-pulse") {
    const pulse = settings.quality === "minimum" ? 9 : 12 + Math.sin(game.elapsed * 4) * 8;
    context.shadowBlur = pulse;
    context.lineWidth = 3;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 25, 0, Math.PI * 2);
    context.stroke();
    context.beginPath();
    context.arc(game.player.x, game.player.y, 20, 0, Math.PI * 2);
    context.stroke();
    return;
  }
  if (shieldSkin.shape === "star-points") {
    const rotation = settings.goldShieldRotates ? game.elapsed * 0.45 : 0;
    context.save();
    context.translate(game.player.x, game.player.y);
    context.rotate(rotation);
    context.lineWidth = 3;
    context.beginPath();
    for (let point = 0; point < 10; point++) {
      const angle = -Math.PI / 2 + point * Math.PI / 5;
      const radius = point % 2 === 0 ? 27 : 15;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (point === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
    context.stroke();
    context.restore();
    return;
  }
  if (shieldSkin.shape === "eclipse") {
    context.lineWidth = 3;
    context.beginPath();
    context.ellipse(game.player.x, game.player.y, 27, 21, -0.3, 0, Math.PI * 2);
    context.stroke();
    context.beginPath();
    context.arc(game.player.x + 5, game.player.y, 18, -Math.PI / 2, Math.PI / 2);
    context.stroke();
    return;
  }
  if (shieldSkin.shape === "christmas-lights") {
    const mode = shieldSkin.lightsMode || "off";
    const blinkSpeed = mode === "fast" ? 12 : mode === "slow" ? 2.2 : 0;
    const isBright = mode === "steady" ||
      (mode !== "off" && Math.sin(game.elapsed * blinkSpeed) > (mode === "fast" ? 0.15 : 0));
    context.strokeStyle = "#55525e";
    context.shadowBlur = 0;
    context.lineWidth = 3;
    context.beginPath();
    context.arc(game.player.x, game.player.y, 25, 0, Math.PI * 2);
    context.stroke();
    const lightColors = mode === "off" || !isBright
      ? ["#34323b", "#393641", "#34323b", "#393641"]
      : ["#55f28a", "#ffe15a", "#ff536b", "#51cfff"];
    for (let index = 0; index < 8; index++) {
      const angle = Math.PI * 2 * index / 8;
      context.fillStyle = lightColors[index % lightColors.length];
      context.shadowColor = context.fillStyle;
      context.shadowBlur = isBright && settings.quality !== "minimum" ? 9 : 0;
      context.beginPath();
      context.arc(game.player.x + Math.cos(angle) * 25, game.player.y + Math.sin(angle) * 25, 3, 0, Math.PI * 2);
      context.fill();
    }
    return;
  }
  const legendaryGlow = shieldSkin.rarity === "legendary" && settings.quality !== "minimum"
    ? 9 + Math.sin(game.elapsed * 5) * 5
    : 0;
  context.shadowBlur = settings.quality === "minimum" ? 0 : 9 + legendaryGlow;
  context.lineWidth = 2;
  context.beginPath();
  if (shieldSkin.shape === "petal-ring") {
    context.arc(game.player.x, game.player.y, 25, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = `${shieldSkin.color}55`;
    for (let index = 0; index < 8; index++) {
      const angle = Math.PI * 2 * index / 8;
      const x = game.player.x + Math.cos(angle) * 20;
      const y = game.player.y + Math.sin(angle) * 20;
      context.beginPath();
      context.ellipse(x, y, 5.5, 11, angle, 0, Math.PI * 2);
      context.fill();
      context.stroke();
    }
  } else if (shieldSkin.shape === "hexagon") {
    for (let index = 0; index < 6; index++) {
      const angle = Math.PI * index / 3;
      const x = game.player.x + Math.cos(angle) * 25;
      const y = game.player.y + Math.sin(angle) * 25;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
  } else {
    context.arc(game.player.x, game.player.y, 25, 0, Math.PI * 2);
  }
  if (shieldSkin.shape !== "petal-ring") context.stroke();
  if (shieldSkin.shape === "double-circle") {
    context.beginPath();
    context.arc(game.player.x, game.player.y, 20, 0, Math.PI * 2);
    context.stroke();
  }
}

function drawPlayerLifeBar() {
  const maximumShield = MAX_SHIELD_HP;
  const width = 46;
  const height = 4;
  const x = game.player.x - width / 2;
  const y = Math.min(canvas.height - 8, game.player.y + 35);
  const initialShieldActive = game.elapsed < game.initialShieldUntil;
  const fraction = initialShieldActive
    ? 1
    : Math.max(0, Math.min(1, game.shieldHp / maximumShield));
  const color = game.elapsed < game.initialShieldUntil ? "#a4a9b5" : selectedSkin("shield").color;
  context.save();
  context.fillStyle = "rgba(5, 5, 20, .9)";
  context.fillRect(x, y, width, height);
  context.strokeStyle = "rgba(220, 230, 245, .8)";
  context.lineWidth = 0.7;
  context.strokeRect(x, y, width, height);
  context.fillStyle = color;
  context.shadowColor = color;
  context.shadowBlur = settings.quality === "minimum" ? 0 : 6;
  context.fillRect(x + 1, y + 1, Math.max(0, (width - 2) * fraction), height - 2);
  context.restore();
}

function burst(x, y, color = null) {
  const amount = settings.quality === "high" ? 14 : settings.quality === "medium" ? 5 : 0;
  for (let index = 0; index < amount; index++) {
    const angle = Math.random() * Math.PI * 2;
    const life = 0.3 + Math.random() * 0.45;
    game.particles.push({
      x, y, vx: Math.cos(angle) * (30 + Math.random() * 110),
      vy: Math.sin(angle) * (30 + Math.random() * 110),
      life, maxLife: life, color: color || (index % 2 ? "#31eaff" : "#ff3cc7")
    });
  }
}

function fireworkBurst(x, y) {
  const amount = settings.quality === "high" ? 28 : settings.quality === "medium" ? 14 : 0;
  const colors = ["#31eaff", "#ff536b", "#fff4e8", "#ffd45c"];
  for (let index = 0; index < amount; index++) {
    const angle = Math.PI * 2 * index / amount + Math.random() * 0.18;
    const speed = 45 + Math.random() * 125;
    const life = 0.4 + Math.random() * 0.45;
    game.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life,
      maxLife: life,
      color: colors[index % colors.length]
    });
  }
}

function clamp(value, minimum, maximum) {
  return Math.max(minimum, Math.min(maximum, value));
}

function updateMissionClock() {
  if (missionState.expiresAt && Date.now() >= missionState.expiresAt) resetMissionCycle();
  else renderMissions();
}

function runDebugChecks() {
  const expectedLuckDropOdds = { common: 58.6, uncommon: 25, rare: 10, epic: 5, legendary: 1.4 };
  const expectedLuckDropCoins = { common: 100, uncommon: 250, rare: 500, epic: 1000, legendary: 2500 };
  const expectedDiamondPackages = [
    [100, 799], [500, 2199], [1000, 4899],
    [2500, 9599], [4500, 25099], [7800, 54099]
  ];
  const specialBox = storeData?.specialLootBox;
  const specialBoxOdds = Array.isArray(specialBox?.skinIds) && Array.isArray(specialBox?.coinRewards)
    ? specialBox.skinIds.length * specialBox.skinOdds +
    specialBox.coinRewards.reduce((sum, reward) => sum + reward.odds, 0)
    : 0;
  const checks = [
    ["Canvas inicializado", Boolean(context)],
    ["Canvas vertical 360 x 640", canvas.width === 360 && canvas.height === 640],
    ["Dados de missão válidos", Boolean(missionData?.missionSets?.length)],
    ["Dados de skins válidos", Boolean(skinData?.categories?.ship?.length && skinData?.categories?.shield?.length && skinData?.categories?.shot?.length)],
    ["Escudo Láctea ultrapassa o raio normal",
      skinData?.categories?.shield.find((skin) => skin.id === "shield-lactea")?.artwork?.radius * 0.46 > 25],
    ["Dados de eventos válidos", Array.isArray(eventData?.events)],
    ["Eventos de janeiro e recompensa de Último Guerreiro válidos",
      eventData?.events.some((event) => event.id === SCORE_EVENT_ID &&
        event.phases?.length === 5 && event.phases.at(-1).scoreTargets.at(-1) === 850000) &&
      eventData?.events.some((event) => event.id === CLOSE_CALL_EVENT_ID &&
        event.gameMode === "close-call" && event.phases?.length === 11) &&
      badgeData?.badges.some((badge) => badge.id === "last-warrior" &&
        badge.rarity === "legendary" && badge.secret)],
    ["Evento de Natal tem quatro fases e chefe de 5.000 pontos",
      Boolean(eventData?.events.some((event) =>
        event.id === "natal-2026" && event.phases?.length === 4 && event.bossScoreBonus === 5000 &&
        event.milestoneRewards?.length === 3))],
    ["Evento Yeti tem três fases, Arena 11 e recompensa lendária",
      Boolean(eventData?.events.some((event) =>
        event.id === YETI_EVENT_ID && event.gameMode === "yeti-arena" &&
        event.phases?.length === 3 && event.yeti?.health === 400 &&
        event.yeti.enragedLaserIntervalMs === 300 &&
        event.completionReward?.badgeId === "yeti-champion-2026" &&
        event.completionReward.diamonds === 1000))],
    ["Solar Neon tem seis fases e recompensa Via e Láctea em 1.100.000 pontos",
      Boolean(eventData?.events.some((event) =>
        event.id === "solar-neon-2027" && event.gameMode === "standard" &&
        event.phases?.length === 6 && event.phases.at(-1).scoreTargets.at(-1) === 1100000 &&
        event.cardGalaxy?.metadata?.id === "M31-ANDROMEDA" &&
        event.cardGalaxy?.starfield?.count === 340 &&
        event.milestoneRewards?.length === 2 &&
        event.milestoneRewards.every((reward) => reward.atScore === 1100000) &&
        event.milestoneRewards.some((reward) => reward.skinId === "ship-via") &&
        event.milestoneRewards.some((reward) => reward.skinId === "shield-lactea")))],
    ["Desafio Neon Cinza tem três etapas e pacote épico na meta de 440.000",
      Boolean(eventData?.events.some((event) =>
        event.id === "neon-cinza-2026" && event.gameMode === "standard" &&
        event.phases?.length === 3 && event.phases.at(-1).scoreTargets.at(-1) === 440000 &&
        event.milestoneRewards?.length === 3 &&
        event.milestoneRewards.every((reward) => reward.atScore === 440000 &&
          skinCategories.some((category) => skinData.categories[category].some((skin) =>
            skin.id === reward.skinId && skin.rarity === "epic")))))],
    ["Catálogo de emblemas válido",
      (badgeData?.badges.length === 25 ||
        ((rankedFeaturesEnabled() || rankedCatalogIntegrated) && badgeData?.badges.length === 28)) &&
      badgeData.badges.some((badge) => badge.id === "player-beta" && badge.rarity === "legendary")],
    ["Códigos promocionais válidos", Array.isArray(promoCodeData?.codes)],
    ["Idioma suportado", Object.hasOwn(translations, language)],
    ["Qualidade gráfica válida", qualityLevels.includes(settings.quality)],
    ["Seis missões diárias", Boolean(missionData?.missionSets?.length && currentSet().missions.length === 6)],
    ["Intervalo de tiro em 500 ms", SHOT_INTERVAL_MS === 500],
    ["Inimigos valem 50 pontos", ENEMY_SCORE === 50],
    ["Próximo chefe surge 60 segundos após a derrota",
      nextBossSpawnAt(75) - 75 === BOSS_INTERVAL_SECONDS],
    ["100 pontos rendem 10 moedas", SCORE_PER_COIN_REWARD === 100 && COINS_PER_REWARD === 10 && coinsForScore(250) === 20],
    ["Três vidas iniciais", INITIAL_LIVES === 3],
    ["Chance de escudo de 1 em 50", SHIELD_DROP_CHANCE === 1 / 50],
    ["Chance de tiro triplo de 1 em 20", TRIPLE_SHOT_DROP_CHANCE === 1 / 20],
    ["Tiro triplo dura 15 segundos", TRIPLE_SHOT_DURATION_SECONDS === 15],
    ["Distorção temporal tem limite de 7s e blindagem titânica de 25s",
      TEMPORAL_DISTORTION_DURATION_SECONDS === 7 && TITANIC_DURATION_SECONDS === 25],
    ["Chances dos power-ups especiais foram reduzidas",
      REGENERATION_DROP_CHANCE < TEMPORAL_DISTORTION_DROP_CHANCE &&
      TEMPORAL_DISTORTION_DROP_CHANCE < 0.1 && TITANIC_DROP_CHANCE < 0.1],
    ["Passe Neon possui 40 níveis, custa 450 diamantes e solta fichas a cada 15 segundos",
      originalBattlePassData?.levels.length === 40 && originalBattlePassData.priceDiamonds === 450 &&
      originalBattlePassData.tokenIntervalSeconds === 15 &&
      originalBattlePassData.visibleFrom === GAME_PATCH_RELEASE_AT],
    ["Passe O Sol mantém os conjuntos, o banner e as 40 recompensas",
      solarSystemBattlePassData?.levels.length === 40 &&
      solarSystemBattlePassData.levels[9].premium.some((reward) => reward.skinId === "ship-mercury") &&
      solarSystemBattlePassData.levels[24].premium.some((reward) => reward.skinId === "ship-earth") &&
      solarSystemBattlePassData.levels[34].premium.some((reward) => reward.frameId === "solar_earth_banner") &&
      solarSystemBattlePassData.levels[39].premium.some((reward) => reward.skinId === "ship-sun")],
    ["Aurora Boreal é grátis e Sol & Terra está no nível 25 grátis",
      profileFrameData?.frames.some((frame) => frame.id === "aurora_boreal" && frame.gratis) &&
      solarSystemBattlePassData?.levels[24].free.some((reward) =>
        reward.type === "profile-frame" && reward.frameId === "sol_e_terra")],
    ["A Joia do Sistema possui quatro fases e recompensa final de 900.000 pontos",
      Boolean(eventData?.events.some((event) =>
        event.id === "joia-do-sistema-2027" && event.phases?.length === 4 &&
        event.phases.at(-1).scoreTargets.at(-1) === 900000 &&
        event.milestoneRewards.some((reward) => reward.badgeId === "jewel-of-the-system")))],
    ["As chances de As Estrelas somam 100% e Saturno tem 1,1%",
      Boolean(storeData?.starsDrop &&
        Math.abs([...storeData.starsDrop.planetSets, ...storeData.starsDrop.rewards]
          .reduce((sum, reward) => sum + reward.odds, 0) - 100) < 0.000001 &&
        storeData.starsDrop.planetSets.find((set) => set.id === "saturn")?.odds === 1.1)],
    ["Código DEPURATIONMODE libera o painel de depuração",
      Boolean(promoCodeData?.codes.some((promo) =>
        promo.code === "DEPURATIONMODE" && promo.unlockFeatures?.includes("debug")))],
    ["Faixas de fichas do passe são 5, 10, 20 e 25",
      battlePassData?.levelRequirements.every((count, index) =>
        count === (index < 7 ? 5 : index < 16 ? 10 : index < 26 ? 20 : 25))],
    ["Habilidades iniciais duram 30, 45 e 120 segundos",
      STARTING_ABILITIES.map((ability) => ability.duration).join(",") === "30,45,120"],
    ["Novas contas recebem uma carga de cada habilidade inicial",
      STARTING_ABILITIES.every((ability) =>
        normalizeAccount({ battlePass: { startingAbilityCharges: { [ability.id]: 1 } } })
          .battlePass.startingAbilityCharges[ability.id] === 1)],
    ["Melhorias limitadas ao nível 10", MAX_UPGRADE_LEVEL === 10],
    ["Preço inicial de melhoria é 100 moedas", ["damage", "hull", "shield"].every((type) => newUpgradePrices()[type] === 100)],
    ["Luck Drop custa 1.000 Neon-moedas", storeData?.luckDrop?.priceCoins === 1000],
    ["Caixa Especial tem quatro skins e chances de 100%",
      specialBox?.skinIds?.length === 4 && specialBox.skinOdds === 3.1 &&
      Math.abs(specialBoxOdds - 100) < 0.000001 &&
      specialBox?.coinRewards?.find((reward) => reward.amount === 100000)?.odds === 0.3],
    ["Pacote Fim de Ano custa 1.000 diamantes e tem três skins",
      storeData?.yearEndPack?.priceDiamonds === 1000 &&
      storeData.yearEndPack.items.length === 3 &&
      yearEndPackIsActive(Date.parse("2026-12-01T12:00:00-03:00")) &&
      !yearEndPackIsActive(Date.parse("2027-01-01T00:00:00-03:00"))],
    ["Habilidades das naves especiais têm tempos e custos configurados",
      SPECIAL_SHIP_ABILITIES["ship-special-flame"].duration === 190 &&
      SPECIAL_SHIP_ABILITIES["ship-special-flame"].cost === 4 &&
      SPECIAL_SHIP_ABILITIES["ship-special-ice"].duration === 120 &&
      SPECIAL_SHIP_ABILITIES["ship-special-void"].duration === 30 &&
      SPECIAL_SHIP_ABILITIES["ship-special-void"].cost === 2 &&
      SPECIAL_SHIP_ABILITIES["ship-special-explosive"].duration === 200 &&
      SPECIAL_SHIP_ABILITIES["ship-special-explosive"].cost === 1],
    ["Chances do Luck Drop totalizam 100%, com 1,4% lendária",
      Boolean(storeData?.luckDrop) &&
      Math.abs(Object.values(storeData.luckDrop.rarityOdds).reduce((sum, odds) => sum + odds, 0) - 100) < 0.000001 &&
      Object.entries(expectedLuckDropOdds).every(([rarity, chance]) =>
        storeData.luckDrop.rarityOdds[rarity] === chance)],
    ["Recompensas em Neon-moedas do Luck Drop válidas",
      Boolean(storeData?.luckDrop) &&
      Object.entries(expectedLuckDropCoins).every(([rarity, amount]) =>
        storeData.luckDrop.coinRewards[rarity] === amount)],
    ["Skins do Pacote Inicial excluídas do Luck Drop",
      Boolean(storeData?.welcomePackage?.items) &&
      storeData.welcomePackage.items.every((packItem) => {
        const packSkin = skinData.categories[packItem.category]?.find((skin) => skin.id === packItem.skinId);
        return Boolean(packSkin && !getLuckDropEligibleSkins(packSkin.rarity)
          .some((skin) => skin.id === packSkin.id));
      })],
    ["Skins de passe e evento excluídas da Luck Drop da loja",
      skinCategories.flatMap((category) => skinData.categories[category])
        .filter((skin) => getPassAndEventSkinIds().has(skin.id))
        .every((skin) => !getLuckDropEligibleSkins(skin.rarity).some((candidate) => candidate.id === skin.id))],
    ["Luck Drops do passe não incluem skins de evento",
      ["common", "uncommon", "rare", "epic", "legendary"]
        .flatMap((rarity) => getBattlePassDropEligibleSkins(rarity))
        .every((skin) => !getEventSkinIds().has(skin.id))],
    ["Vazio Neon é uma skin lendária de nave", skinData?.categories?.ship?.some((skin) =>
      skin.id === "ship-void-neon" && skin.rarity === "legendary" && skin.shape === "void-neon")],
    ["Pacotes de diamantes configurados", storeData?.diamondPackages?.length === expectedDiamondPackages.length &&
      expectedDiamondPackages.every(([amount, cost], index) =>
        storeData.diamondPackages[index].diamonds === amount && storeData.diamondPackages[index].priceMoneyVoid === cost)],
    ["Cooldown do minigame é de seis horas", ACCURACY_COOLDOWN_MS === 6 * 60 * 60 * 1000],
    ["Minigame premia 100 Money-Void", ACCURACY_REWARD_MONEY_VOID === 10000],
    ["Conta possui saldos e caixa de entrada", Boolean(account && Number.isSafeInteger(account.diamonds) &&
      Number.isSafeInteger(account.moneyVoid) &&
      Array.isArray(account.inbox?.messages) && Array.isArray(account.inbox?.rewards))],
    ["Quatro chefes têm ataques diferentes e no máximo 400 de vida",
      BOSS_TYPES.length === 4 && BOSS_TYPES[0].health === BOSS_MAX_HEALTH &&
      new Set(BOSS_TYPES.map((boss) => boss.attack)).size === BOSS_TYPES.length &&
      Math.max(...BOSS_TYPES.map((boss) => boss.health)) <= 400],
    ["Chefe hexagonal tem três protetores de 10 de vida",
      BOSS_GUARDIAN_COUNT === 3 && GUARDIAN_MAX_HEALTH === 10],
    ["Kamikaze avisa por 1,2 segundo e explode em raio de 56",
      KAMIKAZE_FUSE_SECONDS === 1.2 && KAMIKAZE_BLAST_RADIUS === 56]
  ];
  const passed = checks.every(([, result]) => result);
  $("#debug-output").textContent = checks.map(([label, result]) => `${result ? t("checkPassed") : t("checkFailed")}: ${label} `).join("\n");
  if (!passed) showToast("Uma ou mais verificações falharam; consulte o painel de depuração.");
}

async function fetchGameData(url) {
  const maxAttempts = 3;
  let lastError;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    let response;
    try {
      response = await fetch(url, { cache: "no-store" });
    } catch (error) {
      lastError = error;
    }

    if (response?.ok) {
      try {
        return await response.json();
      } catch (error) {
        console.error(`Invalid game data JSON: ${url}`, error);
        throw error;
      }
    }
    if (response && !response.ok) {
      lastError = new Error(`HTTP ${response.status}`);
      if (response.status < 500 && response.status !== 408 && response.status !== 429) break;
    }
    if (attempt < maxAttempts - 1) {
      await new Promise((resolve) => setTimeout(resolve, 350 * (attempt + 1)));
    }
  }
  console.error(`Could not load game data: ${url}`, lastError);
  throw new Error(`Game data request failed for ${url}: ${lastError?.message || "unknown error"}`);
}

async function initialize() {
  loadSettings();
  $("#scheduled-update-dialog").addEventListener("cancel", (event) => event.preventDefault());
  scheduleScheduledUpdate();
  try {
    const dataFiles = [
      "data/missions.json",
      "data/skins.json?v=119",
      "data/store.json?v=119",
      "data/events.json",
      "data/badges.json",
      "data/promo-codes.json",
      "data/battle-pass.json",
      "data/battle-pass-2027.json",
      "data/ranked-leagues.json",
      "data/ranked-skins.json",
      "data/profile-frames.json",
      "data/clan-crests.json"
    ];
    const [
      missionPayload, skinPayload, storePayload, eventPayload, badgePayload,
      promoCodePayload, battlePassPayload, solarPassPayload, rankedPayload,
      rankedSkinPayload, framePayload, clanCrestData
    ] = await Promise.all(dataFiles.map(fetchGameData));
    [missionData, skinData, storeData, eventData, badgeData, promoCodeData,
      originalBattlePassData, solarSystemBattlePassData, rankedLeagueData,
      rankedSkinData, profileFrameData] = [
      missionPayload, skinPayload, storePayload, eventPayload, badgePayload,
      promoCodePayload, battlePassPayload, solarPassPayload, rankedPayload,
      rankedSkinPayload, framePayload
    ];
    clanCatalog = Array.isArray(clanCrestData.crests) ? clanCrestData.crests : [];
    if (!clanCatalog.length || clanCatalog.some((crest) =>
      !Number.isInteger(crest.id) || typeof crest.name !== "string" ||
      typeof crest.category !== "string" || typeof crest.emblem !== "string")) {
      throw new Error("O catálogo de brasões dos clãs está inválido.");
    }
    battlePassData = originalBattlePassData;
    validateMissionData(missionData);
    validateSkinData(skinData);
    validateStoreData(storeData, skinData, profileFrameData);
    validateEventData(eventData);
    validateBadgeData(badgeData);
    validatePromoCodeData(promoCodeData, skinData);
    validateBattlePassData(battlePassData);
    validateBattlePassData(solarSystemBattlePassData);
    validateRankedData(rankedLeagueData, profileFrameData);
    integrateRankedCatalog();
    selectBattlePassCatalog();
    populateAdminGiftCatalogs();
    updateAdminGiftFields();
    renderMissions();
    renderEvents();
    renderBadges();
    renderBattlePass();
    renderSkins();
    renderOwnProfile();
    updateBattlePassVisibility();
    setInterval(updateBattlePassCountdown, 1000);
    setInterval(updateRankedSeasonCountdown, 1000);
    updateWeeklyCompetitionClock();
    setInterval(updateMissionClock, 1000);
    setInterval(expireSkinTrials, 60 * 1000);
    setInterval(renderAccuracyScreen, 1000);
    setInterval(() => {
      refreshAiCompetition();
      if (!$("#screen-leaderboard").hidden && activeCompetitionMode === "ai") {
        void loadLeaderboard(activeLeaderboardScope);
      }
    }, 60000);
    setInterval(updateWeeklyCompetitionClock, 1000);
    setInterval(() => {
      if (hasAdminPanelAccess()) {
        void refreshAdminSession().catch((error) => {
          $("#admin-status").textContent = error.message;
        });
      }
    }, 10 * 60 * 1000);
    setInterval(() => void refreshAdminGiftInbox(), 60 * 1000);
    setInterval(() => {
      if (account?.cloudUid) void loadFriends({ silent: true });
    }, 60 * 1000);
    setInterval(() => {
      if (account?.cloudUid) return;
      const notice = $("#cloud-migration-notice");
      if (account?.migrationDeadlineAt && account.migrationDeadlineAt > Date.now()) {
        notice.textContent = t("localMigrationCountdown").replace("{time}", formatDuration(
          account.migrationDeadlineAt - Date.now()
        ));
      } else if (account?.migrationDeadlineAt) {
        try {
          applyLocalMigrationDeadline();
          clearTimeout(cloudSyncTimer);
          localStorage.removeItem(STORAGE_KEYS.activeAccount);
          requireAuthentication();
          $("#auth-status").textContent = t("localMigrationExpired");
        } catch (error) {
          $("#auth-status").textContent = error.message;
        }
      }
    }, 60 * 1000);
    setInterval(renderEvents, 60000);
    setInterval(updateEventCountdown, 1000);
    setInterval(renderCloseCallRetryStatus, 1000);
    setInterval(updateLoginEventCountdown, 1000);
    setInterval(renderStore, 60000);
    setInterval(updateBattlePassVisibility, 60000);
    updateReleaseUi();
    setInterval(updateReleaseUi, 60000);
    offerTimer = setInterval(renderOfferCountdown, 1000);
  } catch (error) {
    console.error("Game startup failed.", error);
    $("#mission-list").textContent = t("gameDataLoadError");
    $("#mission-timer").textContent = "";
    $("#skin-grid").textContent = t("gameDataLoadError");
    $("#auth-status").textContent = t("gameDataLoadError");
    $("#test-shield").disabled = true;
    $("#test-triple").disabled = true;
    $("#test-pass-token").disabled = true;
    $("#test-game-over").disabled = true;
    $("#test-boss").disabled = true;
    $("#complete-missions").disabled = true;
    setPlayButtonsDisabled(true);
    return;
  }
  try {
    const storedCloudSession = localStorage.getItem(STORAGE_KEYS.cloudSession);
    cloudSession = storedCloudSession ? JSON.parse(storedCloudSession) : null;
    adminSessionToken = sessionStorage.getItem(STORAGE_KEYS.adminSession);
    const migration = applyLocalMigrationDeadline();
    if (migration.expiredCount > 0) {
      $("#auth-status").textContent = t("localMigrationExpired");
    }
    const activeId = localStorage.getItem(STORAGE_KEYS.activeAccount);
    const activeAccount = activeId ? migration.accounts.find((entry) => entry.id === activeId) : null;
    if (activeAccount) {
      if (activeAccount.cloudUid && cloudSession?.uid === activeAccount.cloudUid && cloudSession.refreshToken) {
        try {
          const response = await refreshCloudSession();
          const restoredAccount = normalizeCloudAccount(
            response,
            activeAccount.email || "",
            activeAccount.passwordSalt,
            activeAccount.passwordHash
          );
          cacheCloudAccount(restoredAccount);
          updateAccount(restoredAccount);
        } catch (error) {
          if (error.status === 403) {
            writeAccounts(readAccounts().filter((entry) => entry.id !== activeAccount.id));
            localStorage.removeItem(STORAGE_KEYS.activeAccount);
            requireAuthentication();
            throw error;
          }
          updateAccount(activeAccount);
          $("#auth-status").textContent = error.message;
        }
      } else {
        updateAccount(activeAccount);
      }
      if (account?.adminMode || account?.admEnabled) {
        try {
          if (adminSessionToken) await refreshAdminSession();
          else await startAdminSession(account.cloudUid);
        } catch (error) {
          clearAdminSession();
          if (error.status === 403) updateAccount({ ...account, adminRole: null, adminMode: false });
          $("#admin-status").textContent = error.message;
        }
      } else if (adminSessionToken) {
        await endAdminSession();
      }
      setPlayButtonsDisabled(false);
    } else {
      localStorage.removeItem(STORAGE_KEYS.activeAccount);
      if (adminSessionToken) await endAdminSession();
      else clearAdminSession();
      clearCloudSession();
      requireAuthentication();
    }
  } catch (error) {
    $("#auth-status").textContent = error.message;
    setPlayButtonsDisabled(true);
  }
}

function findCachedCloudAccountByUsername(accounts, username) {
  const normalizedName = username.toLocaleLowerCase("pt-BR");
  return accounts.find((entry) =>
    entry.cloudUid &&
    entry.normalizedName === normalizedName &&
    typeof entry.email === "string" &&
    entry.email.includes("@")
  ) || null;
}

async function submitAuthForm(form, mode) {
  const data = new FormData(form);
  const username = String(data.get("username") || "").trim();
  const identity = String(data.get("identity") || "").trim();
  const email = String(data.get("email") || "").trim();
  const password = String(data.get("password") || "");
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  $("#auth-status").textContent = "";
  try {
    const accounts = readAccounts();
    let activeAccount;
    if (mode === "register") {
      const normalizedName = username.toLocaleLowerCase("pt-BR");
      if (!/^[\p{L}\p{N}_-]{3,20}$/u.test(username)) throw new Error(t("invalidCredentials"));
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) throw new Error(t("invalidCredentials"));
      if (password.length < 10 || password.length > 128) throw new Error(t("invalidCredentials"));
      if (data.get("faqAcknowledged") !== "on") throw new Error(t("faqRequired"));
      const salt = randomHex(16);
      const createdAt = Date.now();
      const initialState = normalizeAccount({
        id: randomHex(16),
        playerId: `NV - ${randomHex(4).toUpperCase()} `,
        username,
        normalizedName,
        passwordSalt: salt,
        passwordHash: await hashPassword(password, salt),
        coins: 0,
        diamonds: 0,
        moneyVoid: 0,
        eventProgress: {},
        eventPhaseProgress: {},
        ownedSkins: Object.values(defaultSkins),
        equippedSkins: { ...defaultSkins },
        upgrades: { damage: 1, hull: 1, shield: 1 },
        nextUpgradePrices: newUpgradePrices(),
        bestScore: 0,
        battlePass: {
          abilityCharges: 0,
          startingAbilityCharges: Object.fromEntries(STARTING_ABILITIES.map((ability) => [ability.id, 1]))
        },
        badges: {},
        equippedBadges: [],
        leaderboardOptIn: false,
        region: "",
        welcomeOffer: { available: true, purchased: false, expiresAt: Date.now() + 45 * 24 * 60 * 60 * 1000 },
        luckDropsOpened: 0,
        accuracyGame: { nextAvailableAt: 0 },
        inbox: {
          messages: [{
            id: randomHex(8),
            title: { "pt-BR": t("inboxWelcomeTitle"), en: translations.en.inboxWelcomeTitle },
            body: { "pt-BR": t("inboxWelcomeBody"), en: translations.en.inboxWelcomeBody },
            createdAt: Date.now(),
            read: false
          }],
          rewards: []
        },
        createdAt
      });
      const response = await cloudRequest("/api/auth/register", {
        method: "POST",
        auth: false,
        body: { username, email, password, state: initialState }
      });
      saveCloudSession(response);
      activeAccount = normalizeCloudAccount(response, email, salt, initialState.passwordHash);
      cacheCloudAccount(activeAccount);
    } else {
      if (identity.includes("@")) {
        const response = await cloudRequest("/api/auth/login", {
          method: "POST",
          auth: false,
          body: { email: identity, password }
        });
        const existing = accounts.find((entry) => entry.cloudUid === response.profile.uid);
        const salt = existing?.passwordSalt || randomHex(16);
        const passwordHash = existing?.passwordHash || await hashPassword(password, salt);
        saveCloudSession(response);
        activeAccount = normalizeCloudAccount(response, identity, salt, passwordHash);
        cacheCloudAccount(activeAccount);
      } else {
        const normalizedName = identity.toLocaleLowerCase("pt-BR");
        const cloudAccount = findCachedCloudAccountByUsername(accounts, normalizedName);
        if (cloudAccount) {
          const response = await cloudRequest("/api/auth/login", {
            method: "POST",
            auth: false,
            body: { email: cloudAccount.email, password }
          });
          const salt = cloudAccount.passwordSalt || randomHex(16);
          const passwordHash = cloudAccount.passwordHash || await hashPassword(password, salt);
          saveCloudSession(response);
          activeAccount = normalizeCloudAccount(response, cloudAccount.email, salt, passwordHash);
          cacheCloudAccount(activeAccount);
        } else {
          const existing = accounts.find((entry) => entry.normalizedName === normalizedName && !entry.cloudUid);
          if (!existing || await hashPassword(password, existing.passwordSalt) !== existing.passwordHash) {
            throw new Error(t("invalidCredentials"));
          }
          clearCloudSession();
          activeAccount = existing;
        }
      }
    }
    if (activeAccount.adminMode || (activeAccount.admEnabled && activeAccount.cloudUid)) {
      const session = await startAdminSession(activeAccount.cloudUid);
      if (!activeAccount.admEnabled) {
        activeAccount = normalizeAccount({
          ...activeAccount,
          adminRole: session.role,
          adminMode: true
        });
      }
    }
    else if (adminSessionToken) await endAdminSession();
    activateAccount(activeAccount);
    setPlayButtonsDisabled(false);
    form.reset();
    if (mode === "register") showToast(t("accountCreated"));
  } catch (error) {
    $("#auth-status").textContent = error.message;
  } finally {
    submitButton.disabled = false;
  }
}

$("#cloud-migration-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const button = $("#confirm-cloud-migration");
  button.disabled = true;
  $("#cloud-migration-error").textContent = "";
  try {
    if (!account) throw new Error(t("invalidCredentials"));
    if (account.cloudUid) throw new Error(t("cloudMigrationAlreadyDone"));
    const storedAccount = readAccounts().find((entry) => entry.id === account.id);
    const localPassword = String(data.get("localPassword") || "");
    const email = String(data.get("email") || "").trim();
    const cloudPassword = String(data.get("cloudPassword") || "");
    if (!storedAccount || await hashPassword(localPassword, storedAccount.passwordSalt) !== storedAccount.passwordHash) {
      throw new Error(t("invalidCredentials"));
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      cloudPassword.length < 10 || cloudPassword.length > 128) {
      throw new Error(t("invalidCredentials"));
    }
    const salt = randomHex(16);
    const passwordHash = await hashPassword(cloudPassword, salt);
    const response = await cloudRequest("/api/auth/register", {
      method: "POST",
      auth: false,
      body: {
        username: storedAccount.username,
        email,
        password: cloudPassword,
        state: { ...storedAccount, missionState }
      }
    });
    saveCloudSession(response);
    const migratedAccount = normalizeCloudAccount(response, email, salt, passwordHash);
    cacheCloudAccount(migratedAccount);
    writeAccounts(readAccounts().filter((entry) => entry.id !== storedAccount.id || entry.cloudUid === response.profile.uid));
    activateAccount(migratedAccount);
    form.reset();
    $("#cloud-migration-dialog").close();
    showToast(t("cloudMigrationSuccess"));
  } catch (error) {
    $("#cloud-migration-error").textContent = error.message || t("cloudApiUnavailable");
  } finally {
    button.disabled = false;
  }
});

$("#backup-import-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const submitButton = form.querySelector('button[type="submit"]');
  const formData = new FormData(form);
  const file = formData.get("backup");
  submitButton.disabled = true;
  $("#auth-status").textContent = "";
  try {
    if (!(file instanceof File) || !file.size) throw new Error(t("backupFileRequired"));
    const password = String(formData.get("password") || "");
    const { account: importedAccount, missions: importedMissions } =
      await decryptBackup(file, password, String(formData.get("username") || ""));
    const previousAccounts = readAccounts();
    if (importedAccount.cloudUid) {
      if (!importedAccount.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(importedAccount.email)) {
        throw new Error(t("backupInvalid"));
      }
      const response = await cloudRequest("/api/auth/login", {
        method: "POST",
        auth: false,
        body: { email: importedAccount.email, password }
      });
      if (!response.profile || response.profile.uid !== importedAccount.cloudUid) {
        throw new Error(t("backupInvalid"));
      }
      const salt = randomHex(16);
      const passwordHash = await hashPassword(password, salt);
      saveCloudSession(response);
      let restoredAccount = normalizeCloudAccount(response, importedAccount.email, salt, passwordHash);
      if (restoredAccount.adminMode || restoredAccount.admEnabled) {
        const session = await startAdminSession(restoredAccount.cloudUid);
        if (!restoredAccount.admEnabled) {
          restoredAccount = normalizeAccount({
            ...restoredAccount,
            adminRole: session.role,
            adminMode: true
          });
        }
      }
      const retainedAccounts = previousAccounts.filter((entry) =>
        entry.normalizedName !== restoredAccount.normalizedName && entry.cloudUid !== restoredAccount.cloudUid
      );
      writeAccounts([...retainedAccounts, restoredAccount]);
      activateAccount(restoredAccount);
      setPlayButtonsDisabled(false);
      form.reset();
      $("#auth-status").textContent = t("backupCloudRestored");
      return;
    }
    const localAccount = { ...importedAccount };
    for (const key of [
      "cloudUid", "cloudRefreshToken", "cloudIdToken", "cloudSessionExpiresAt",
      "email", "adminMode", "adminRole", "admEnabled"
    ]) delete localAccount[key];
    const restoredLocalAccount = normalizeAccount(localAccount);
    const replacementIds = new Set(previousAccounts
      .filter((entry) => entry.normalizedName === restoredLocalAccount.normalizedName ||
        entry.id === restoredLocalAccount.id)
      .map((entry) => entry.id));
    const updatedAccounts = previousAccounts.filter((entry) => !replacementIds.has(entry.id));
    updatedAccounts.push(restoredLocalAccount);
    writeAccounts(updatedAccounts);
    try {
      localStorage.setItem(`${STORAGE_KEYS.missions}.${restoredLocalAccount.playerId}`, JSON.stringify(importedMissions));
    } catch (error) {
      writeAccounts(previousAccounts);
      throw new Error(`${t("localStorageUnavailable")} ${error.message} `);
    }
    if (adminSessionToken) await endAdminSession();
    clearCloudSession();
    activateAccount(restoredLocalAccount);
    setPlayButtonsDisabled(false);
    form.reset();
    $("#auth-status").textContent = t("backupImported");
  } catch (error) {
    $("#auth-status").textContent = error.message || t("backupInvalid");
  } finally {
    submitButton.disabled = false;
  }
});
$("#backup-import-form").querySelector('button[type="submit"]').disabled = false;

$("#open-export-account").addEventListener("click", () => {
  $("#export-account-error").textContent = "";
  $("#export-account-password").value = "";
  $("#export-account-dialog").showModal();
  $("#export-account-password").focus();
});
$("#cancel-export-account").addEventListener("click", () => $("#export-account-dialog").close());
$("#export-account-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  $("#export-account-error").textContent = "";
  try {
    const backup = await createEncryptedBackup($("#export-account-password").value);
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const download = document.createElement("a");
    download.href = url;
    download.download = `neon - void -${account.playerId}.json`;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    $("#export-account-dialog").close();
    showToast(t("backupExported"));
  } catch (error) {
    $("#export-account-error").textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

async function purchaseWelcomePack() {
  const button = $("#confirm-purchase");
  button.disabled = true;
  $("#purchase-error").textContent = "";
  try {
    if (!account.welcomeOffer.available || account.welcomeOffer.purchased) throw new Error(t("offerExpired"));
    if (account.welcomeOffer.expiresAt <= Date.now()) {
      account.welcomeOffer.available = false;
      persistAccount(account);
      throw new Error(t("offerExpired"));
    }
    const pack = storeData.welcomePackage;
    if (coins < pack.priceCoins) throw new Error(t("insufficientCoins"));
    const purchasedAccount = {
      ...account,
      coins: coins - pack.priceCoins,
      welcomeOffer: { ...account.welcomeOffer, available: false, purchased: true }
    };
    const { account: updatedAccount, item } = addVaultItem(purchasedAccount, "welcome-pack");
    const finalAccount = recordBadge(updatedAccount, "first-coin-purchase");
    persistAccount(finalAccount);
    $("#purchase-dialog").close();
    showToast(t("packagePurchased"));
    promptVaultAcquisition(item);
  } catch (error) {
    $("#purchase-error").textContent = error.message;
    button.disabled = coins < storeData.welcomePackage.priceCoins || !account.welcomeOffer.available;
  }
}

async function saveLeaderboardPreferences() {
  if (!account) return;
  const optIn = $("#leaderboard-opt-in");
  const region = $("#leaderboard-region");
  const status = $("#leaderboard-preference-status");
  optIn.disabled = true;
  region.disabled = true;
  status.textContent = "";
  try {
    persistAccount({ ...account, leaderboardOptIn: optIn.checked, region: region.value });
    status.textContent = t("leaderboardSaved");
    if (!$("#screen-leaderboard").hidden) loadLeaderboard(activeLeaderboardScope);
  } catch (error) {
    optIn.checked = account.leaderboardOptIn === true;
    region.value = account.region || "";
    status.textContent = error.message;
  } finally {
    optIn.disabled = false;
    region.disabled = false;
  }
}

function saveRankedProfilePreference() {
  if (!account) return;
  const optIn = $("#ranked-profile-opt-in");
  const status = $("#ranked-profile-preference-status");
  optIn.disabled = true;
  status.textContent = "";
  try {
    persistAccount({ ...account, rankedProfileVisible: optIn.checked });
    status.textContent = t("rankedProfileSaved");
    renderOwnProfile();
  } catch (error) {
    optIn.checked = account.rankedProfileVisible === true;
    status.textContent = error.message;
  } finally {
    optIn.disabled = false;
  }
}

function saveBattlePassCollectionPreference() {
  if (!account) return;
  const optIn = $("#battle-pass-collection-opt-in");
  const status = $("#battle-pass-collection-preference-status");
  optIn.disabled = true;
  status.textContent = "";
  try {
    persistAccount({ ...account, battlePassCollectionVisible: optIn.checked });
    status.textContent = t("battlePassCollectionSaved");
    renderOwnProfile();
  } catch (error) {
    optIn.checked = account.battlePassCollectionVisible !== false;
    status.textContent = error.message;
  } finally {
    optIn.disabled = false;
  }
}

document.addEventListener("click", (event) => {
  const nav = $("#quick-nav");
  const navToggle = $("#quick-nav-toggle");
  if (!event.target.closest("#quick-nav, #quick-nav-toggle")) {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", t("menuOpen"));
    navToggle.querySelector("span").textContent = "☰";
  }
  const target = event.target.closest("button, a");
  if (!target) return;
  if (target.closest("#quick-nav") && target.id !== "quick-nav-toggle") {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", t("menuOpen"));
    navToggle.querySelector("span").textContent = "☰";
  }
  if (target.dataset.openGameSite) {
    openGameSite(target.dataset.openGameSite);
    return;
  }
  if (target.dataset.configureShipSkill) {
    selectedShipSkillSkin = target.dataset.configureShipSkill;
    activeShipSkillCategory = "ship";
    shipSkillOnlyView = true;
    showScreen("evolution");
    return;
  }
  if (target.dataset.shipSkillCategory) {
    activeShipSkillCategory = target.dataset.shipSkillCategory;
    renderShipSkills();
    return;
  }
  if (target.dataset.equipSpecialShip) {
    equipSpecialShipSkin(target.dataset.equipSpecialShip);
    return;
  }
  if (target.dataset.equipShipSkill) {
    equipLastBreath(target.dataset.equipShipSkill);
    return;
  }
  if (target.dataset.closeCallPowerUp) {
    chooseCloseCallPowerUp(target.dataset.closeCallPowerUp);
    return;
  }
  if (target.dataset.closeCallRestore) {
    restoreCloseCallPowerUp(target.dataset.closeCallRestore);
    return;
  }
  if (target.id === "close-call-event-retry" || target.id === "close-call-retry-button") {
    purchaseCloseCallRetry();
    return;
  }
  if (target.dataset.screen === "events") {
    playEventAudio(eventAudio.events);
  } else if (target.dataset.screen === "skins") {
    playEventAudio(eventAudio.skins);
  } else if (target.dataset.screen === "vault") {
    playEventAudio(eventAudio.vault);
  } else if (target.dataset.screen === "leaderboard") {
    playEventAudio(eventAudio.ranking);
  } else if (target.dataset.action === "ranked-mode" && !rankedModeActive) {
    playEventAudio(eventAudio.ranked);
  } else if (target.dataset.screen === "store") {
    playEventAudio(eventAudio.store);
  } else {
    playEventAudio(eventAudio.button);
  }
  if (target.dataset.skinSortToggle !== undefined) {
    skinSortOrder = skinSortOrder === "asc" ? "desc" : "asc";
    renderSkins();
    return;
  }
  if (target.dataset.skinFavorite) {
    toggleSkinFavorite(target.dataset.skinFavorite);
    return;
  }
  if (target.dataset.runModifier) {
    chooseBossModifier(target.dataset.runModifier);
    return;
  }
  if (target.id === "revive-pay-button") {
    purchaseRevive();
    return;
  }
  if (target.id === "revive-cancel-button") {
    cancelReviveOffer();
    return;
  }
  if (target.dataset.action === "ranked-mode") {
    if (!rankedFeaturesEnabled() || !rankedLeagueData) return;
    rankedModeActive = !rankedModeActive;
    renderRankedLobby();
    return;
  }
  if (target.dataset.action === "training") {
    if (!account) {
      requireAuthentication();
      return;
    }
    trainingRunPending = true;
    void startGame();
    return;
  }
  if (target.id === "training-shield") {
    if (!game.trainingMode) return;
    game.invulnerableUntil = Math.max(game.invulnerableUntil, game.elapsed + 60);
    updatePowerupStatus();
    return;
  }
  if (target.id === "training-triple-shot") {
    if (!game.trainingMode) return;
    game.tripleShotUntil = Math.min(
      game.elapsed + TRIPLE_SHOT_MAX_DURATION_SECONDS,
      Math.max(game.tripleShotUntil, game.elapsed) + 60
    );
    updatePowerupStatus();
    return;
  }
  if (target.id === "training-exit") {
    abandonRun();
    return;
  }
  if (target.id === "dev-mode-toggle") {
    const enabled = !isDevelopmentVersion();
    if (!setDevelopmentMode(enabled)) return;
    showScreen(enabled ? "home" : "admin");
    showToast(t(enabled ? "devModeEnabledToast" : "devModeDisabledToast"));
    return;
  }
  if (target.id === "dev-mode-exit") {
    if (!setDevelopmentMode(false)) return;
    showScreen("home");
    showToast(t("devModeDisabledToast"));
    return;
  }
  if (target.id === "adm-open-admin-panel") {
    showScreen("admin");
    return;
  }
  if (target.id === "ranked-play-button") {
    if (!rankedFeaturesEnabled() || !rankedLeagueData) return;
    rankedRunPending = true;
    openStartingSkills();
    return;
  }
  if (target.id === "ranked-shield-button") {
    if (!rankedFeaturesEnabled() || !rankedLeagueData) return;
    renderRankedRewardCards();
    $("#ranked-rewards-dialog").showModal();
    return;
  }
  if (target.dataset.rankedScope) {
    $("#ranked-national-tab").setAttribute("aria-selected", String(target.dataset.rankedScope === "national"));
    $("#ranked-global-tab").setAttribute("aria-selected", String(target.dataset.rankedScope === "global"));
    renderRankedLobby();
  }
  if (target.id === "close-ranked-rewards") $("#ranked-rewards-dialog").close();
  if (target.id === "quick-nav-toggle") {
    const expanded = navToggle.getAttribute("aria-expanded") !== "true";
    navToggle.setAttribute("aria-expanded", String(expanded));
    navToggle.setAttribute("aria-label", t(expanded ? "menuClose" : "menuOpen"));
    navToggle.querySelector("span").textContent = expanded ? "×" : "☰";
    nav.classList.toggle("is-open", expanded);
    return;
  }
  if (target.dataset.action === "release-notes") {
    $("#release-notes-dialog").showModal();
    return;
  }
  if (target.dataset.loginEventClaim) {
    claimLoginEventReward(Number(target.dataset.loginEventClaim));
    return;
  }
  if (target.dataset.authMode) setAuthMode(target.dataset.authMode);
  if (target.hasAttribute("data-faq")) openFaq();
  if (target.dataset.badgeId) openBadgeDetails(target.dataset.badgeId);
  if (target.dataset.luckDropInfo) openLuckDropInfo(target.dataset.luckDropInfo);
  if (target.dataset.lootSkinPreview) openLootSkinPreview(target.dataset.lootSkinPreview);
  if (target.dataset.vaultItemId && target.id !== "open-vault-item") {
    selectedVaultItemId = target.dataset.vaultItemId;
    renderVault();
  }
  if (target.dataset.storeTab) {
    $$("[data-store-tab]").forEach((tab) =>
      tab.setAttribute("aria-selected", String(tab === target)));
    $("#store-standard-items").hidden = target.dataset.storeTab !== "standard";
    $("#store-loot-boxes").hidden = target.dataset.storeTab !== "loot-boxes";
  }
  if (target.dataset.coinSkinCategory) {
    activeCoinSkinCategory = target.dataset.coinSkinCategory;
    renderCoinSkinShop();
  }
  if (target.dataset.coinSkinId) openCoinSkinPurchase(target.dataset.coinSkinId);
  if (target.dataset.diamondOffer) openDiamondStoreOffer(target.dataset.diamondOffer);
  if (target.id === "buy-special-box-quantity") {
    openSpecialLootSpin(Number($("#special-box-quantity").value));
  }
  if (target.id === "buy-pass-presale") openPassPresalePurchase();
  if (target.id === "buy-uncommon-pack") openUncommonPackPurchase();
  if (target.id === "confirm-uncommon-pack") purchaseUncommonPack();
  if (target.id === "cancel-uncommon-pack") $("#uncommon-pack-purchase-dialog").close();
  if (target.id === "buy-year-end-pack") openYearEndPackPurchase();
  if (target.id === "confirm-year-end-pack") purchaseYearEndPack();
  if (target.id === "cancel-year-end-pack") $("#year-end-pack-purchase-dialog").close();
  if (target.dataset.friendProfile) void openPublicProfile(target.dataset.friendProfile);
  if (target.dataset.removeFriend) void removeFriendFromUi(target.dataset.removeFriend);
  if (target.id === "clan-create-button") {
    $("#clan-create-dialog").showModal();
    return;
  }
  if (target.id === "clan-create-cancel") {
    $("#clan-create-dialog").close();
    return;
  }
  if (target.dataset.clanTab) {
    activeClansTab = target.dataset.clanTab;
    renderClans();
    if (activeClansTab === "battle") void refreshClanBattle();
    return;
  }
  if (target.dataset.clanSaleOfferAction) {
    let counterAmount = null;
    if (target.dataset.clanSaleOfferAction === "counter") {
      const value = window.prompt(t("clanOfferAmount"));
      if (value === null) return;
      counterAmount = Number(value);
      if (!Number.isSafeInteger(counterAmount) || counterAmount < 1) return;
    }
    const saleOffer = (clanData.ownClan?.saleOffers || [])
      .find((offer) => offer.id === target.dataset.clanSaleOfferId);
    void respondClanSaleOffer(
      saleOffer?.sellerClanId || clanData.ownClan?.id,
      target.dataset.clanSaleOfferId,
      target.dataset.clanSaleOfferAction,
      counterAmount
    );
    return;
  }
  if (target.dataset.clanPropose) {
    activeClansTab = "management";
    renderClans();
    const form = $("#clan-real-negotiation-form");
    if (form) {
      form.sellerClanId.value = target.dataset.clanPropose;
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      form.amount?.focus();
    }
    return;
  }
  if (target.dataset.clanLike) {
    void (async () => {
      try {
        await cloudRequest(`/api/clans/${encodeURIComponent(target.dataset.clanLike)}/like`, { method: "POST", body: {} });
        await loadClans({ silent: true });
      } catch (error) {
        $("#clans-status").textContent = error.message;
      }
    })();
    return;
  }
  if (target.dataset.clanBuyCrest) {
    void performClanShop("crest", { crestId: Number(target.dataset.clanBuyCrest) });
    return;
  }
  if (target.hasAttribute("data-clan-buy-skins")) {
    void performClanShop("skins");
    return;
  }
  if (target.dataset.clanBuyCards) {
    const quantity = target.closest(".clan-shop-upgrade")?.querySelector("[data-clan-card-quantity]");
    if (!quantity || !quantity.reportValidity()) return;
    void performClanShop("cards", {
      type: target.dataset.clanBuyCards,
      quantity: Number(quantity.value)
    });
    return;
  }
  if (target.dataset.clanUpgrade) {
    void performClanShop("upgrade", { type: target.dataset.clanUpgrade });
    return;
  }
  if (target.hasAttribute("data-clan-refresh-battle")) {
    void refreshClanBattle();
    return;
  }
  if (target.hasAttribute("data-clan-claim-drop")) {
    const clan = clanData.ownClan;
    if (clan) void submitClanForm(null, "/battle/claim", {}, t("clanClaimDrop"));
    return;
  }
  if (target.hasAttribute("data-clan-hire-ai")) {
    void hireClanAiPlayers();
    return;
  }
  if (target.dataset.clanAcceptAiOffer && target.dataset.clanAiId) {
    const clan = clanData.ownClan;
    if (clan) void submitClanForm(null, "/ai-offers", {
      aiId: target.dataset.clanAiId,
      acceptOfferId: target.dataset.clanAcceptAiOffer
    }, t("clanAiAcquired"));
    return;
  }
  if (target.dataset.clanJoin) {
    void joinClanFromUi(target.dataset.clanJoin);
    return;
  }
  if (target.dataset.clanRequestAction) {
    void answerClanRequestFromUi(target.dataset.clanRequestUid, target.dataset.clanRequestAction);
    return;
  }
  if (target.hasAttribute("data-clan-leave")) {
    void leaveClanFromUi();
    return;
  }
  if (target.dataset.friendRequestAction) {
    void answerFriendRequestFromUi(target.dataset.friendRequestId, target.dataset.friendRequestAction);
  }
  if (target.dataset.friendAction === "add") {
    void sendFriendRequestFromProfile(target.dataset.friendUid, target);
  }
  if (target.dataset.friendAction === "accept") {
    void answerFriendRequestFromUi(target.dataset.friendRequestId, "accept");
  }
  if (target.dataset.friendAction === "gift") openFriendGiftDialog(target.dataset.friendUid);
  if (target.dataset.friendAction === "gift-currency") openFriendResourceGiftDialog(target.dataset.friendUid);
  if (target.dataset.collectionTab) {
    activeCollectionTab = target.dataset.collectionTab;
    renderBadges();
  }
  if (target.dataset.eventTab) {
    const showShop = target.dataset.eventTab === "shop";
    $("#event-details-tab").setAttribute("aria-selected", String(!showShop));
    $("#event-shop-tab").setAttribute("aria-selected", String(showShop));
    $("#event-details-panel").hidden = showShop;
    $("#event-shop-panel").hidden = !showShop;
    if (showShop) {
      const currentEvent = eventData?.events.find((entry) => entry.id === $("#play-event-button").dataset.eventId);
      if (currentEvent?.shop) renderFrostShop(currentEvent);
    }
  }
  if (target.dataset.frostSkin) purchaseFrostShopItem("skin", target.dataset.frostSkin);
  if (target.dataset.frostCoins) purchaseFrostShopItem("coins", Number(target.dataset.frostCoins));
  if (target.dataset.frostBoost) purchaseFrostShopItem("boost");
  if (target.dataset.competitionMode) {
    activeCompetitionMode = target.dataset.competitionMode;
    void loadLeaderboard(activeLeaderboardScope);
  }
  if (target.dataset.purchaseStartingSkill) {
    purchaseStartingAbility(target.dataset.purchaseStartingSkill, Number(target.dataset.quantity));
  }
  if (target.dataset.upgradeLastBreath) {
    purchaseLastBreathUpgrade();
  }
  if (target.dataset.switchAccount) {
    void switchNeonAccount(target.dataset.switchAccount);
  }
  if (target.id === "add-neon-account") addNeonAccount();
  if (target.id === "play-event-button") {
    event.preventDefault();
    openStartingSkills(target.dataset.eventId);
    return;
  }
  if (target.dataset.startingAbility) {
    selectedStartingAbility = target.dataset.startingAbility;
    renderStartingSkills();
  }
  if (target.id === "confirm-starting-skill") confirmStartingSkill();
  if (target.id === "cancel-starting-skill") {
    rankedRunPending = false;
    rankedRunActive = false;
    const previousScreen = pendingStartEventId ? "event" : "home";
    pendingStartEventId = null;
    selectedStartingAbility = null;
    showScreen(previousScreen);
  }
  if (target.id === "buy-battle-pass-premium") openBattlePassPurchase();
  if (target.id === "open-battle-pass-drop") openBattlePassDrop();
  if (target.dataset.treeEvolutionLevel) purchaseChristmasTreeEvolution(Number(target.dataset.treeEvolutionLevel));
  if (target.dataset.sunEvolutionLevel) purchaseSunEvolution(Number(target.dataset.sunEvolutionLevel));
  if (target.dataset.treeSelectedLevel) selectChristmasTreeLevel(Number(target.dataset.treeSelectedLevel));
  if (target.dataset.sunStage) selectSunStage(Number(target.dataset.sunStage));
  if (target.dataset.sunShieldStage) selectSunShieldStage(Number(target.dataset.sunShieldStage));
  if (target.dataset.lightsModeOption) updateChristmasLightsMode(target.dataset.lightsModeOption);
  if (target.dataset.leaderboardScope) void loadLeaderboard(target.dataset.leaderboardScope);
  if (target.dataset.eventSkin) showEvent(target.dataset.eventSkin);
  if (target.dataset.eventId) showEvent(target.dataset.eventId);
  if (target.dataset.inboxTab) {
    activeInboxTab = target.dataset.inboxTab;
    renderInbox();
    if (activeInboxTab === "rewards") void refreshAdminGiftInbox();
  }
  if (target.dataset.claimReward) claimInboxReward(target.dataset.claimReward);
  if (target.dataset.diamondPackage) openDiamondPurchase(target.dataset.diamondPackage);
  if (target.dataset.diamondSkin) openDiamondSkinPurchase(target.dataset.diamondSkin);
  if (target.id === "open-purchase") openPurchaseDialog();
  if (target.id === "pause-settings-button") {
    showScreen("settings");
    return;
  }
  if (target.id === "settings-return-to-game") {
    showScreen("game");
    return;
  }
  if (target.dataset.screen) {
    event.preventDefault();
    if (target.dataset.screen === "evolution") shipSkillOnlyView = false;
    if (!$("#screen-game").hidden) {
      if (game.running || game.overlayMode === "paused") abandonRun();
      else {
        game.running = false;
        $("#game-overlay").hidden = true;
      }
    }
    showScreen(target.dataset.screen);
  }
  if (target.dataset.action === "play") openStartingSkills();
  if (target.dataset.action === "starting-skills") {
    if (!canAccessStartingSkillShortcut()) {
      showToast(t("devModeDenied"));
      return;
    }
    if (!account || hasAnyStartingAbilityCharges()) openStartingSkills();
    else showToast(t("startingSkillNoCharges"));
  }
  if (target.dataset.action === "tutorial") openTutorial();
  if (target.dataset.action === "exit") showToast(t("exitNotice"));
  if (target.dataset.quality) {
    settings.quality = target.dataset.quality;
    document.body.dataset.quality = settings.quality;
    $$("[data-quality]").forEach((button) => button.setAttribute("aria-pressed", String(button === target)));
    saveSettings();
  }
  if (target.dataset.scoreAnimation) {
    settings.scoreAnimation = target.dataset.scoreAnimation;
    $$("[data-score-animation]").forEach((button) => button.setAttribute("aria-pressed", String(button === target)));
    saveSettings();
  }
  if (target.dataset.upgradeType) purchaseUpgrade(target.dataset.upgradeType);
  if (target.dataset.skinCategory) {
    activeSkinCategory = target.dataset.skinCategory;
    renderSkins();
  }
  if (target.dataset.skinId && skinData) {
    target.disabled = true;
    try {
      if (!hasSkinAccess(account, target.dataset.skinId)) throw new Error(t("eventLocked"));
      persistAccount({
        ...account,
        equippedSkins: { ...account.equippedSkins, [activeSkinCategory]: target.dataset.skinId }
      });
      renderSkins();
    } catch (error) {
      showToast(error.message);
    } finally {
      target.disabled = false;
    }
  }
  if (target.dataset.nameColor) selectNameColor(target.dataset.nameColor);
});

$("#promo-code-form").addEventListener("submit", (event) => {
  event.preventDefault();
  void redeemPromoCode($("#promo-code-input").value);
});
$("#edit-username").addEventListener("click", openUsernameChangeDialog);
$("#username-change-form").addEventListener("submit", (event) => void submitUsernameChange(event));
$("#cancel-username-change").addEventListener("click", () => $("#username-change-dialog").close());
$("#close-game-site").addEventListener("click", () => $("#game-site-dialog").close());
$("#game-site-dialog").addEventListener("close", () => {
  $("#game-site-frame").removeAttribute("src");
});
async function refreshNeonAccountFromSite() {
  const ownerUid = account?.cloudUid;
  if (!ownerUid) return;
  try {
    const response = await cloudRequest("/api/me");
    if (account?.cloudUid !== ownerUid || !response.state) return;
    const merged = mergeCloudFriendGiftState(account, response.state);
    persistAccount(normalizeAccount({
      ...merged,
      moneyVoid: response.state.moneyVoid,
      moneyVoidSchema: response.state.moneyVoidSchema,
      accuracyGame: response.state.accuracyGame || merged.accuracyGame
    }));
  } catch (error) {
    showToast(error.message);
  }
}
window.addEventListener("message", (event) => {
  if (event.source !== $("#game-site-frame").contentWindow) return;
  if (event.data?.type === "neonVoidAccountUpdated") {
    void refreshNeonAccountFromSite();
  } else if (event.data?.type === "neonVoidBackToSites") {
    $("#game-site-dialog").close();
    showScreen("sites");
  }
});
$("#friend-search-form").addEventListener("submit", (event) => void submitFriendSearch(event));
$("#clan-create-form").addEventListener("submit", (event) => void submitClanCreate(event));
$("#clan-tabs").addEventListener("keydown", (event) => {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  const tabs = [...$("#clan-tabs").querySelectorAll('[role="tab"]')];
  const currentIndex = tabs.indexOf(event.target.closest('[role="tab"]'));
  if (currentIndex < 0 || !tabs.length) return;
  event.preventDefault();
  const nextIndex = event.key === "Home" ? 0
    : event.key === "End" ? tabs.length - 1
      : (currentIndex + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
  tabs[nextIndex].focus();
  tabs[nextIndex].click();
});
document.addEventListener("submit", (event) => {
  const form = event.target;
  if (!["clan-prepare-form", "clan-ai-offer-form", "clan-distribute-form"].includes(form.id)) return;
  event.preventDefault();
  const values = new FormData(form);
  if (form.id === "clan-prepare-form") {
    const upgrades = Object.fromEntries(["attack", "defense", "health", "fireRate"]
      .map((type) => [type, Number(values.get(type))]));
    void submitClanForm(form, "/prepare", { upgrades }, t("clanPreparationSaved"));
  } else if (form.id === "clan-ai-offer-form") {
    void (async () => {
      try {
        const clan = clanData.ownClan;
        if (!clan) return;
        const result = await cloudRequest(`/api/clans/${encodeURIComponent(clan.id)}/ai-offers`, {
          method: "POST",
          body: { aiId: values.get("aiId"), amount: Number(values.get("amount")) }
        });
        await loadClans({ silent: true });
        showToast(result.accepted
          ? t("clanAiOfferAccepted").replace("{name}", result.offer.aiName)
          : result.offer.status === "declined"
            ? t("clanAiOfferDeclined").replace("{name}", result.offer.aiName)
            : t("clanAiCounterOffer").replace("{amount}", result.offer.amount.toLocaleString(language)));
      } catch (error) {
        $("#clans-status").textContent = error.message;
      }
    })();
  } else {
    void submitClanForm(form, "/distribute", {
      uid: values.get("uid"),
      amount: Number(values.get("amount"))
    }, t("clanDistributionSuccess"));
  }
});
$("#profile-resources-button").addEventListener("click", (event) => {
  const expanded = event.currentTarget.getAttribute("aria-expanded") !== "true";
  event.currentTarget.setAttribute("aria-expanded", String(expanded));
  $("#own-profile-resources").hidden = !expanded;
});
$("#login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  void submitAuthForm(event.currentTarget, "login");
});
$("#login-form").querySelector('button[type="submit"]').disabled = false;
$("#register-form").addEventListener("submit", (event) => {
  event.preventDefault();
  void submitAuthForm(event.currentTarget, "register");
});
$("#register-form").querySelector('button[type="submit"]').disabled = false;
$("#guest-account-button").addEventListener("click", () => void startGuestSession());
$("#open-cloud-migration").addEventListener("click", () => {
  $("#cloud-migration-error").textContent = "";
  $("#cloud-migration-dialog").showModal();
});
$("#cancel-cloud-migration").addEventListener("click", () => $("#cloud-migration-dialog").close());
$("#close-player-profile").addEventListener("click", () => {
  $("#player-profile-dialog").close();
  activeAdminProfileUid = null;
  activePublicProfile = null;
  $("#admin-player-actions").hidden = true;
});
$("#confirm-special-loot").addEventListener("click", confirmSpecialLootSpin);
$("#giant-roulette-info").addEventListener("click", openGiantRouletteInfo);
$("#giant-roulette-spin-one").addEventListener("click", () => openGiantRouletteSpin(1));
$("#giant-roulette-spin-ten").addEventListener("click", () => openGiantRouletteSpin(10));
$("#confirm-giant-roulette").addEventListener("click", () => void confirmGiantRouletteSpin());
$("#cancel-giant-roulette").addEventListener("click", () => {
  if (giantRouletteSpinInProgress) return;
  pendingGiantRouletteQuantity = 0;
  pendingGiantRouletteUsesTickets = false;
  $("#giant-roulette-dialog").close();
});
$("#close-giant-roulette").addEventListener("click", () => {
  pendingGiantRouletteQuantity = 0;
  pendingGiantRouletteUsesTickets = false;
  $("#giant-roulette-dialog").close();
});
$("#giant-roulette-dialog").addEventListener("cancel", (event) => {
  if (giantRouletteSpinInProgress) {
    event.preventDefault();
    return;
  }
  pendingGiantRouletteQuantity = 0;
  pendingGiantRouletteUsesTickets = false;
});
$("#cancel-special-loot").addEventListener("click", () => {
  if (!specialLootSpinInProgress) {
    pendingSpecialLootQuantity = 0;
    $("#special-loot-dialog").close();
  }
});
$("#close-special-loot").addEventListener("click", () => {
  pendingSpecialLootQuantity = 0;
  $("#special-loot-dialog").close();
});
$("#special-loot-dialog").addEventListener("cancel", (event) => {
  if (specialLootSpinInProgress) event.preventDefault();
});
$("#confirm-friend-gift").addEventListener("click", () => void confirmFriendGift());
$("#cancel-friend-gift").addEventListener("click", () => {
  activeFriendGiftUid = null;
  $("#friend-gift-dialog").close();
});
$("#friend-resource-gift-form").addEventListener("submit", (event) => void confirmFriendResourceGift(event));
$("#friend-resource-gift-form").addEventListener("input", updateFriendResourceGiftForm);
$("#friend-resource-gift-form").addEventListener("change", updateFriendResourceGiftForm);
$("#cancel-friend-resource-gift").addEventListener("click", () => {
  activeFriendResourceGiftUid = null;
  $("#friend-resource-gift-dialog").close();
});
$("#admin-player-search-form").addEventListener("submit", (event) => void submitAdminPlayerSearch(event));
$("#dev-bug-report-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!hasDevelopmentAccess()) {
    $("#dev-bug-report-status").textContent = t("devModeDenied");
    return;
  }
  const report = $("#dev-bug-report").value.trim();
  if (!report) return;
  const activeScreen = $(".screen.active")?.id?.replace(/^screen-/, "") || "unknown";
  const contents = [
    "Neon Void — DEV bug report",
    `Date: ${new Date().toISOString()}`,
    `Version: ${isDevelopmentVersion() ? DEVELOPMENT_VERSION : currentGameVersion()} (DEV)`,
    `Screen: ${activeScreen}`,
    `Browser: ${navigator.userAgent}`,
    "",
    "Description:",
    report
  ].join("\n");
  const url = URL.createObjectURL(new Blob([contents], { type: "text/plain;charset=utf-8" }));
  const download = document.createElement("a");
  download.href = url;
  download.download = `neon-void-dev-bug-${new Date().toISOString().replace(/[:.]/g, "-")}.txt`;
  download.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $("#dev-bug-report").value = "";
  $("#dev-bug-report-status").textContent = t("devBugReportSaved");
});
$("#admin-gift-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!hasAdminPanelAccess() || !activeAdminProfileUid) return;
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const data = new FormData(form);
  const type = String(data.get("type"));
  button.disabled = true;
  $("#admin-player-status").textContent = "";
  const itemFields = {
    skin: { skinId: String(data.get("skinId")) },
    "profile-frame": { frameId: String(data.get("frameId")) },
    badge: { badgeId: String(data.get("badgeId")) },
    "name-color": { color: String(data.get("color")) }
  };
  try {
    const response = await adminRequest(
      `/api/admin/players/${encodeURIComponent(activeAdminProfileUid)}/gift`,
      {
        method: "POST",
        body: Object.hasOwn(itemFields, type)
          ? { type, ...itemFields[type] }
          : { type, amount: Number(data.get("amount")) }
      }
    );
    const reward = response.reward;
    let giftText;
    if (reward.type === "skin") {
      giftText = t("adminGiftSkin").replace("{name}", localizedText(
        skinCategories.flatMap((category) => skinData.categories[category])
          .find((skin) => skin.id === reward.skinId)?.name || { "pt-BR": reward.skinId }
      ));
    } else if (reward.type === "profile-frame") {
      giftText = t("adminGiftProfileFrame").replace("{name}", localizedText(
        profileFrameData.frames.find((frame) => frame.id === reward.frameId)?.nome ||
          { "pt-BR": reward.frameId }
      ));
    } else if (reward.type === "badge") {
      giftText = t("adminGiftBadge").replace("{name}", localizedText(
        badgeData.badges.find((badge) => badge.id === reward.badgeId)?.name ||
          { "pt-BR": reward.badgeId }
      ));
    } else if (reward.type === "name-color") {
      const colorDetails = NAME_COLORS[reward.color];
      if (!colorDetails) throw new Error("Cor retornada inválida.");
      giftText = t("adminGiftNameColor").replace("{name}", t(colorDetails.label));
    } else if (["coins", "diamonds"].includes(reward.type)) {
      giftText = t(reward.type === "coins" ? "adminGiftCoins" : "adminGiftDiamonds")
        .replace("{amount}", reward.amount.toLocaleString(language));
    } else {
      throw new Error("Tipo de presente retornado inválido.");
    }
    $("#admin-player-status").textContent = `${t("giftSent")} ${giftText}`;
  } catch (error) {
    $("#admin-player-status").textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
$("#admin-gift-form").elements.type.addEventListener("change", updateAdminGiftFields);
$("#admin-remove-ranking").addEventListener("click", async () => {
  if (!hasAdminPanelAccess() || !activeAdminProfileUid) return;
  try {
    await adminRequest(`/api/admin/players/${encodeURIComponent(activeAdminProfileUid)}/ranking`, {
      method: "DELETE"
    });
    $("#admin-player-status").textContent = t("adminActionSuccess");
    if (!$("#screen-leaderboard").hidden) void loadLeaderboard(activeLeaderboardScope);
  } catch (error) {
    $("#admin-player-status").textContent = error.message;
  }
});
$("#admin-toggle-ban").addEventListener("click", () => {
  if (activeAdminProfileUid) void changePlayerBan(activeAdminProfileUid, !activeAdminProfileBanned);
});
$("#admin-toggle-creator").addEventListener("click", () => void toggleAdminCreatorStatus());
$("#refresh-admin-players").addEventListener("click", () => void loadBannedPlayers());
$("#logout-button").addEventListener("click", async () => {
  const wasGuest = isGuestAccount();
  try {
    if (accuracyAttemptActive) finishAccuracyAttempt(false);
    clearTimeout(cloudSyncTimer);
    if (adminSessionToken) {
      try {
        await endAdminSession();
      } catch (error) {
        showToast(error.message);
      }
    } else clearAdminSession();
    if (wasGuest) discardGuestAccountData(account);
    clearCloudSession();
    localStorage.removeItem(STORAGE_KEYS.activeAccount);
    requireAuthentication();
    if (wasGuest) {
      window.location.reload();
      return;
    }
    showToast(t("loggedOut"));
  } catch (error) {
    $("#auth-status").textContent = error.message;
  }
});
$("#confirm-purchase").addEventListener("click", () => void purchaseWelcomePack());
$("#cancel-purchase").addEventListener("click", () => $("#purchase-dialog").close());
$("#confirm-spend").addEventListener("click", confirmSpend);
$("#cancel-spend").addEventListener("click", () => $("#spend-confirmation-dialog").close());
$("#spend-confirmation-dialog").addEventListener("close", () => {
  pendingSpendConfirmation = null;
});
$("#cancel-starting-skill-confirm").addEventListener("click", () => $("#starting-skill-dialog").close());
$("#tutorial-dialog").addEventListener("cancel", (event) => {
  event.preventDefault();
  completeTutorial();
});
$("#tutorial-skip").addEventListener("click", completeTutorial);
$("#tutorial-previous").addEventListener("click", () => {
  tutorialStep = Math.max(0, tutorialStep - 1);
  renderTutorialStep();
});
$("#tutorial-next").addEventListener("click", () => {
  tutorialStep = Math.min(TUTORIAL_STEPS.length - 1, tutorialStep + 1);
  renderTutorialStep();
});
$("#tutorial-finish").addEventListener("click", completeTutorial);
$("#skip-starting-skill").addEventListener("click", () => {
  const eventId = pendingStartEventId;
  pendingStartEventId = null;
  selectedStartingAbility = null;
  void startGame(eventId);
});
$("#start-with-selected-skill").addEventListener("click", () => {
  const eventId = pendingStartEventId;
  const abilityId = selectedStartingAbility;
  $("#starting-skill-dialog").close();
  pendingStartEventId = null;
  selectedStartingAbility = null;
  void startGame(eventId, abilityId);
});
$("#cancel-battle-pass-purchase").addEventListener("click", () => $("#battle-pass-purchase-dialog").close());
$("#confirm-battle-pass-purchase").addEventListener("click", purchaseBattlePassPremium);
$("#activate-pass-voucher").addEventListener("click", () => void activatePassVoucher());
$("#cancel-pass-presale").addEventListener("click", () => $("#pass-presale-purchase-dialog").close());
$("#confirm-pass-presale").addEventListener("click", purchasePassPresale);
$("#cancel-coin-skin-purchase").addEventListener("click", () => {
  pendingCoinSkinId = null;
  $("#coin-skin-purchase-dialog").close();
});
$("#confirm-coin-skin-purchase").addEventListener("click", purchaseCoinSkin);
$("#buy-luck-drop").addEventListener("click", openLuckDrop);
$("#buy-stars-drop").addEventListener("click", openStarsDrop);
$("#open-mission-drop").addEventListener("click", openMissionLuckDrop);
$("#spin-luck-drop").addEventListener("click", confirmLuckDropSpin);
$("#luck-drop-quantity").addEventListener("input", updateLuckDropQuantity);
$("#stars-drop-quantity").addEventListener("input", updateStarsDropQuantity);
$("#special-box-quantity").addEventListener("input", updateSpecialLootQuantity);
$("#confirm-diamond-purchase").addEventListener("click", purchaseDiamonds);
$("#cancel-diamond-purchase").addEventListener("click", () => {
  pendingDiamondPackageId = null;
  $("#diamond-purchase-dialog").close();
});
$("#confirm-diamond-offer-purchase").addEventListener("click", purchaseDiamondStoreOffer);
$("#cancel-diamond-offer-purchase").addEventListener("click", () => {
  pendingDiamondOfferId = null;
  $("#diamond-offer-purchase-dialog").close();
});
$("#confirm-diamond-skin-purchase").addEventListener("click", purchaseDiamondSkin);
$("#cancel-diamond-skin-purchase").addEventListener("click", () => {
  pendingDiamondSkinId = null;
  $("#diamond-skin-purchase-dialog").close();
});
$("#close-luck-drop-result").addEventListener("click", () => {
  if (!luckSpinInProgress) $("#luck-drop-result-dialog").close();
});
$("#open-vault-item").addEventListener("click", (event) => {
  event.preventDefault();
  if (event.currentTarget.dataset.vaultItemId) openVaultItem(event.currentTarget.dataset.vaultItemId);
});
$("#vault-open-now").addEventListener("click", (event) => {
  event.preventDefault();
  const acquisition = pendingVaultAcquisition;
  pendingVaultAcquisition = null;
  $("#vault-acquire-dialog").close();
  if (acquisition) openVaultItem(acquisition.itemId, acquisition.quantity);
});
$("#vault-save-for-later").addEventListener("click", (event) => {
  event.preventDefault();
  pendingVaultAcquisition = null;
  $("#vault-acquire-dialog").close();
  showNextVaultAcquisition();
});
$("#close-vault-results").addEventListener("click", () => $("#vault-results-dialog").close());
$("#vault-acquire-dialog").addEventListener("close", () => {
  if (!pendingVaultAcquisition) return;
  pendingVaultAcquisition = null;
  showNextVaultAcquisition();
});
$("#vault-results-dialog").addEventListener("close", showNextVaultAcquisition);
$("#luck-drop-result-dialog").addEventListener("close", showNextVaultAcquisition);
$("#luck-drop-result-dialog").addEventListener("cancel", (event) => {
  if (luckSpinInProgress) event.preventDefault();
});
$("#start-accuracy-game").addEventListener("click", startAccuracyAttempt);
$("#accuracy-hit-area").addEventListener("click", attemptAccuracyHit);
$("#leaderboard-opt-in").addEventListener("change", () => void saveLeaderboardPreferences());
$("#leaderboard-region").addEventListener("change", () => void saveLeaderboardPreferences());
$("#ranked-profile-opt-in").addEventListener("change", saveRankedProfilePreference);
$("#battle-pass-collection-opt-in").addEventListener("change", saveBattlePassCollectionPreference);
$("#sound-effects").addEventListener("change", (event) => {
  settings.soundEffects = event.currentTarget.checked;
  saveSettings();
  updateShipMotorAudio();
  if (settings.soundEffects) playSound("success");
});
$("#music-mute").addEventListener("click", () => {
  settings.musicMuted = !settings.musicMuted;
  saveSettings();
  renderMusicSettings();
  if (jukeboxPreviewAudio) jukeboxPreviewAudio.volume = settings.musicMuted ? 0 : settings.musicVolume / 100;
  if (!settings.musicMuted) void startBackgroundMusic();
});
$("#music-volume").addEventListener("input", (event) => {
  settings.musicVolume = Number(event.currentTarget.value);
  saveSettings();
  updateBackgroundMusic();
  if (jukeboxPreviewAudio) jukeboxPreviewAudio.volume = settings.musicMuted ? 0 : settings.musicVolume / 100;
  if (settings.musicVolume > 0 && !settings.musicMuted) void startBackgroundMusic();
});
$("#music-track").addEventListener("change", (event) => {
  settings.musicTrack = event.currentTarget.value;
  backgroundMusicTrackIndex = ["1", "2", "3", "4"].includes(settings.musicTrack)
    ? Number(settings.musicTrack) - 1 : 0;
  backgroundMusic.loop = settings.musicTrack === "4";
  backgroundMusic.src = BACKGROUND_MUSIC_TRACKS[backgroundMusicTrackIndex];
  backgroundMusic.load();
  saveSettings();
  if (!settings.musicMuted) void startBackgroundMusic();
});
$("#open-jukebox").addEventListener("click", () => {
  renderJukebox();
  $("#jukebox-dialog").showModal();
});
$("#close-jukebox").addEventListener("click", () => $("#jukebox-dialog").close());
$("#jukebox-dialog").addEventListener("close", stopJukeboxPreview);
document.addEventListener("pointerdown", unlockBackgroundMusic, { once: true });
document.addEventListener("keydown", unlockBackgroundMusic, { once: true });
document.addEventListener("change", (event) => {
  if (event.target.id !== "rotate-golden-shield") return;
  settings.goldShieldRotates = event.target.checked;
  saveSettings();
});
$("#close-faq").addEventListener("click", () => $("#faq-dialog").close());
$("#close-luck-drop-info").addEventListener("click", () => $("#luck-drop-info-dialog").close());
$("#close-loot-skin-preview").addEventListener("click", () => $("#loot-skin-preview-dialog").close());
$("#close-badge-detail").addEventListener("click", () => $("#badge-detail-dialog").close());
$("#adm-unlock-collection").addEventListener("click", unlockAdmCollection);
$("#close-release-notes").addEventListener("click", () => $("#release-notes-dialog").close());
$("#release-notes-dialog").addEventListener("close", () => {
  if (!account || Date.now() < GAME_PATCH_RELEASE_AT ||
    account.releaseNotesSeenVersion === currentGameVersion()) return;
  try {
    persistAccount({ ...account, releaseNotesSeenVersion: currentGameVersion() });
  } catch (error) {
    showToast(error.message);
  }
});
$("#open-delete-account").addEventListener("click", () => {
  $("#delete-account-error").textContent = "";
  $("#delete-account-password").value = "";
  $("#delete-account-dialog").showModal();
  $("#delete-account-password").focus();
});
$("#cancel-delete-account").addEventListener("click", () => $("#delete-account-dialog").close());
$("#delete-account-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("#confirm-delete-account");
  button.disabled = true;
  $("#delete-account-error").textContent = "";
  try {
    const accounts = readAccounts();
    const storedAccount = accounts.find((entry) => entry.id === account?.id);
    const password = $("#delete-account-password").value;
    if (!storedAccount || (!storedAccount.cloudUid &&
      await hashPassword(password, storedAccount.passwordSalt) !== storedAccount.passwordHash)) {
      throw new Error(t("invalidCredentials"));
    }
    if (storedAccount.cloudUid) {
      await cloudRequest("/api/me", {
        method: "DELETE",
        body: { email: storedAccount.email, password }
      });
    }
    writeAccounts(accounts.filter((entry) => entry.id !== storedAccount.id));
    clearTimeout(cloudSyncTimer);
    clearCloudSession();
    localStorage.removeItem(STORAGE_KEYS.activeAccount);
    try {
      localStorage.removeItem(missionStorageKey);
      localStorage.removeItem(STORAGE_KEYS.missions);
    } catch (error) {
      showToast(`${t("localDataDeleteError")} ${error.message}`);
    }
    $("#delete-account-dialog").close();
    missionOwnerId = null;
    missionStorageKey = STORAGE_KEYS.missions;
    missionState = { cycle: 0, progress: {}, expiresAt: null };
    coins = 0;
    ownedSkins = new Set(Object.values(defaultSkins));
    selectedSkins = { ...defaultSkins };
    updateWallet();
    requireAuthentication();
    $("#auth-status").textContent = t("deleteAccountSuccess");
  } catch (error) {
    $("#delete-account-error").textContent = error.message || t("deleteAccountError");
  } finally {
    button.disabled = false;
  }
});
$("#canvas-mode").addEventListener("change", (event) => {
  settings.canvasMode = event.target.value;
  saveSettings();
  if (settings.canvasMode === "windowed" && document.fullscreenElement) {
    document.exitFullscreen().catch((error) => showToast(error.message));
  }
});
$("#language-select").addEventListener("change", (event) => {
  language = event.target.value;
  settings.language = language;
  saveSettings();
  applyTranslations();
  renderUsernameSettings();
  renderAdmScreen();
});
$("#mission-popups").addEventListener("change", (event) => {
  settings.missionPopups = event.target.checked;
  saveSettings();
});
$("#pause-button").addEventListener("click", togglePause);
$("#resume-button").addEventListener("click", togglePause);
$("#restart-button").addEventListener("click", () => openStartingSkills(game.eventId));
$("#game-menu-button").addEventListener("click", () => {
  if (pendingMissionVaultNavigation) {
    pendingMissionVaultNavigation = false;
    openMissionLuckDrop();
    return;
  }
  const eventId = game.eventId;
  game.running = false;
  cancelAnimationFrame(game.animationId);
  if (eventId) showEvent(eventId, true);
  else showScreen("home");
});
$("#give-up-button").addEventListener("click", abandonRun);
$("#debug-toggle").addEventListener("click", () => {
  if (!account?.debugEnabled) return;
  const panel = $("#debug-panel");
  panel.hidden = !panel.hidden;
  $("#debug-toggle").setAttribute("aria-expanded", String(!panel.hidden));
});
$("#debug-close").addEventListener("click", () => {
  $("#debug-panel").hidden = true;
  $("#debug-toggle").setAttribute("aria-expanded", "false");
});
$("#run-checks").addEventListener("click", runDebugChecks);
$("#test-boss").addEventListener("click", async () => {
  if ($("#screen-game").hidden || game.overlayMode === "over") await startGame();
  else if (game.overlayMode === "paused") togglePause();
  if (!game.running) return;
  game.boss = null;
  spawnBoss();
});
async function prepareDebugPowerUp(type) {
  if ($("#screen-game").hidden || game.overlayMode === "over") await startGame();
  if (!game.running) return;
  game.powerUps.push({
    x: game.player.x,
    y: game.player.y - 8,
    type,
    speed: 0,
    ...(type === "pass-token" ? { tokenStyle: "snowflake" } : {})
  });
}

$("#test-shield").addEventListener("click", () => void prepareDebugPowerUp("shield"));
$("#test-triple").addEventListener("click", () => void prepareDebugPowerUp("triple"));
$("#test-pass-token").addEventListener("click", () => void prepareDebugPowerUp("pass-token"));
$("#test-game-over").addEventListener("click", async () => {
  if ($("#screen-game").hidden || game.overlayMode === "over") await startGame();
  else if (game.overlayMode === "paused") togglePause();
  if (!game.running) return;
  const plausibleDuration = 250 / ENEMY_SCORE * 0.42 + 0.25;
  if (game.elapsed < plausibleDuration) {
    await new Promise((resolve) => setTimeout(resolve, (plausibleDuration - game.elapsed) * 1000));
  }
  if (!game.running) return;
  game.score = 250;
  game.lives = 1;
  game.bullets = [];
  game.enemies = [{ x: game.player.x, y: game.player.y, speed: 0 }];
  renderScore(false);
  renderLives();
});
$("#reset-coins").addEventListener("click", () => {
  try {
    if (!account) throw new Error(t("invalidCredentials"));
    persistAccount({ ...account, coins: 0 });
  } catch (error) {
    showToast(error.message);
  }
});
$("#grant-test-coins").addEventListener("click", () => {
  try {
    if (!account) throw new Error(t("invalidCredentials"));
    persistAccount({ ...account, coins: 25000 });
  } catch (error) {
    showToast(error.message);
  }
});
$("#complete-missions").addEventListener("click", () => {
  if (!missionData) return;
  currentSet().missions.forEach((mission) => { missionState.progress[mission.id] = mission.goal; });
  maybeStartMissionTimer();
  saveMissionState();
  renderMissions();
  runDebugChecks();
});
$("#reset-progress").addEventListener("click", () => {
  if (!window.confirm(language === "pt-BR" ? "Limpar o progresso e o ciclo atual das missões?" : "Clear mission progress and the current cycle?")) return;
  missionState = { cycle: 0, progress: {}, expiresAt: null };
  saveMissionState();
  renderMissions();
  showToast(t("progressReset"));
});

document.addEventListener("keydown", (event) => {
  if (isScheduledUpdateActive()) return;
  if (event.code === "KeyH" && game.running) {
    const target = event.target;
    if (target instanceof HTMLElement &&
      (target.isContentEditable || target.matches("input, textarea, select, [role='textbox']"))) return;
    event.preventDefault();
    useSpecialAbility();
    return;
  }
  if (event.code === "F3") {
    if (!account?.debugEnabled) return;
    event.preventDefault();
    $("#debug-toggle").click();
    return;
  }
  if (event.code === "Escape") {
    if (!$("#debug-panel").hidden) {
      $("#debug-close").click();
      return;
    }
    if (!$("#screen-game").hidden) togglePause();
  }
});

$("#special-ability-button").addEventListener("click", useSpecialAbility);

function movePlayerToPointer(event) {
  if (!game.running) return;
  const bounds = canvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  game.player.x = clamp((event.clientX - bounds.left) * canvas.width / bounds.width, 16, canvas.width - 16);
  game.player.y = clamp((event.clientY - bounds.top) * canvas.height / bounds.height, 18, canvas.height - 18);
}

canvas.addEventListener("pointermove", movePlayerToPointer);
canvas.addEventListener("pointerdown", (event) => {
  canvas.setPointerCapture(event.pointerId);
  movePlayerToPointer(event);
});

initialize();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("./sw.js")
    .catch((error) => console.error("Não foi possível registrar o service worker do Neon Void.", error));
}
