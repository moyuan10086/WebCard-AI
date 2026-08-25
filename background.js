/**
 * @description 背景脚本，处理右键菜单和消息通信
 */

// 创建右键菜单
chrome.runtime.onInstalled.addListener(() => {
  console.log('扩展已安装，创建右键菜单');
  chrome.contextMenus.create({
    id: 'generateCard',
    title: '生成分享卡片',
    contexts: ['selection', 'page']
  }, () => {
    if (chrome.runtime.lastError) {
      console.error('创建右键菜单失败:', chrome.runtime.lastError);
    }
  });
});

// 处理右键菜单点击
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === 'generateCard') {
    try {
      if (!tab?.id || !tab.url) {
        throw new Error('当前页面不支持生成卡片');
      }
      let text;
      
      if (info.selectionText) {
        // 使用选中的文本
        text = info.selectionText;
      } else {
        // 获取页面内容
        const [result] = await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          function: getPageContent
        });
        
        // 调用AI总结
        text = await getSummary(result.result);
      }

      // 保存卡片数据
      await chrome.storage.local.set({
        cardData: {
          url: tab.url,
          title: tab.title,
          text,
          timestamp: new Date().toISOString()
        }
      });

      // 打开卡片生成器
      chrome.tabs.create({ url: chrome.runtime.getURL('card-generator.html') });
      
    } catch (error) {
      console.error('生成卡片失败:', error);
      chrome.notifications.create({
        type: 'basic',
        iconUrl: chrome.runtime.getURL('assets/icons/icon128.png'),
        title: '生成卡片失败',
        message: error.message || '请检查API设置是否正确'
      });
    }
  }
});

// 获取页面内容的函数（与popup.js中的相同）
function getPageContent() {
  const title = document.title;
  const content = document.body.innerText;
  const mainContent = getMainContent();
  
  return {
    title,
    content,
    mainContent
  };
}

function getMainContent() {
  const selectors = [
    'article',
    '[role="main"]',
    '.article-content',
    '.post-content',
    '.entry-content',
    'main'
  ];

  for (const selector of selectors) {
    const element = document.querySelector(selector);
    if (element) {
      return element.innerText;
    }
  }

  return document.body.innerText;
}

async function getSummary(pageContent) {
  const settings = await chrome.storage.sync.get([
    'provider', 'openaiApiKey', 'openaiBaseUrl', 'deepseekApiKey',
    'deepseekBaseUrl', 'customApiKey', 'customBaseUrl', 'customEndpoint',
    'model', 'maxTokens', 'temperature'
  ]);
  const providerConfig = {
    openai: { key: settings.openaiApiKey, baseUrl: settings.openaiBaseUrl, endpoint: '/v1/chat/completions' },
    deepseek: { key: settings.deepseekApiKey, baseUrl: settings.deepseekBaseUrl, endpoint: '/v1/chat/completions' },
    custom: { key: settings.customApiKey, baseUrl: settings.customBaseUrl, endpoint: settings.customEndpoint || '/v1/chat/completions' }
  }[settings.provider];
  if (!providerConfig?.key || !providerConfig.baseUrl) {
    throw new Error('请先在扩展设置中配置 API');
  }
  const baseUrl = providerConfig.baseUrl.replace(/\/+$/, '');
  const response = await fetch(`${baseUrl}${providerConfig.endpoint.startsWith('/') ? '' : '/'}${providerConfig.endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${providerConfig.key}`
    },
    body: JSON.stringify({
      model: settings.model,
      messages: [
        { role: 'system', content: '你是一个专业的文章总结助手。请简明扼要地总结以下内容，突出重点。' },
        { role: 'user', content: `标题：${pageContent.title}\n\n内容：${pageContent.mainContent}` }
      ],
      max_tokens: Number(settings.maxTokens) || 300,
      temperature: Number(settings.temperature) || 0.5
    })
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || `API请求失败（${response.status}）`);
  }

  const data = await response.json();
  const summary = data.choices?.[0]?.message?.content || data.summary;
  if (!summary) {
    throw new Error('API 返回数据格式错误');
  }
  return summary;
}

// 处理来自content script的消息
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Received message:', message);
  
  if (message.action === 'openCardGenerator') {
    try {
      // 存储选中的文本和页面信息
      chrome.storage.local.set({ cardData: message.data }, () => {
        if (chrome.runtime.lastError) {
          console.error('存储数据失败:', chrome.runtime.lastError);
          return;
        }
        
        // 打开卡片生成器窗口
        chrome.tabs.create({ 
          url: chrome.runtime.getURL('card-generator.html'),
          active: true
        }, (tab) => {
          if (chrome.runtime.lastError) {
            console.error('打开卡片生成器失败:', chrome.runtime.lastError);
          }
        });
      });
    } catch (error) {
      console.error('处理消息失败:', error);
    }
  }
  
  // 确保消息处理完成
  return true;
}); 
