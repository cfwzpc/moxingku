function navigateTo(url) {
    window.location.href = url;
}

function openDeployModal() {
    alert('部署服务功能即将上线');
}

function selectModel(modelId) {
    const treeItems = document.querySelectorAll('.tree-item');
    treeItems.forEach(item => item.classList.remove('active'));
    
    const modelIcons = {
        'hydraulic': '💧',
        'thermal': '🔥',
        'water': '💡',
        'optimization': '⚡',
        'leakage': '🔍'
    };
    
    const modelNames = {
        'hydraulic': '管网水力模型 V3.2',
        'thermal': '热力管网仿真模型',
        'water': '水质预测模型',
        'optimization': '管网优化模型',
        'leakage': '泄漏检测模型'
    };
    
    const modelDescs = {
        'hydraulic': '基于EPANET的供水管网水力计算模型，支持稳态和瞬态模拟',
        'thermal': '热力管网热力仿真模型，支持热负荷预测和能耗分析',
        'water': '水质预测模型，基于机器学习算法预测水质变化趋势',
        'optimization': '管网优化模型，支持管径优化和泵站调度',
        'leakage': '泄漏检测模型，基于压力数据分析识别泄漏点'
    };
    
    event.target.classList.add('active');
    
    const modelIcon = document.querySelector('.model-icon');
    const modelTitle = document.querySelector('.model-info h2');
    const modelDesc = document.querySelector('.model-desc');
    
    if (modelIcon) modelIcon.textContent = modelIcons[modelId] || '📦';
    if (modelTitle) modelTitle.textContent = modelNames[modelId] || '未知模型';
    if (modelDesc) modelDesc.textContent = modelDescs[modelId] || '';
}

function showTab(tabId) {
    const tabs = document.querySelectorAll('.tab');
    const contents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    contents.forEach(content => content.style.display = 'none');
    
    const activeTab = document.querySelector(`.tab:nth-child(${['preview', 'debug', 'params', 'results'].indexOf(tabId) + 1})`);
    const activeContent = document.getElementById(tabId);
    
    if (activeTab) activeTab.classList.add('active');
    if (activeContent) activeContent.style.display = 'block';
}

function resetModel() {
    if (confirm('确定要重置模型参数吗？')) {
        const inputs = document.querySelectorAll('.param-input');
        inputs.forEach(input => {
            if (input.type === 'number') {
                input.value = input.defaultValue;
            }
        });
        alert('模型已重置');
    }
}

function runSimulation() {
    const consoleOutput = document.getElementById('consoleOutput');
    if (consoleOutput) {
        consoleOutput.innerHTML += '<div class="log-entry info">[INFO] 开始运行模拟...</div>';
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
        
        setTimeout(() => {
            consoleOutput.innerHTML += '<div class="log-entry info">[INFO] 加载边界条件...</div>';
            consoleOutput.scrollTop = consoleOutput.scrollHeight;
        }, 500);
        
        setTimeout(() => {
            consoleOutput.innerHTML += '<div class="log-entry info">[INFO] 执行水力计算...</div>';
            consoleOutput.scrollTop = consoleOutput.scrollHeight;
        }, 1000);
        
        setTimeout(() => {
            consoleOutput.innerHTML += '<div class="log-entry success">[SUCCESS] 模拟完成！</div>';
            consoleOutput.scrollTop = consoleOutput.scrollHeight;
        }, 1500);
    }
}

function clearConsole() {
    const consoleOutput = document.getElementById('consoleOutput');
    if (consoleOutput) {
        consoleOutput.innerHTML = '<div class="log-entry info">[INFO] 控制台已清空</div>';
    }
}

function executeCommand() {
    const input = document.getElementById('debugInput');
    const consoleOutput = document.getElementById('consoleOutput');
    
    if (input && consoleOutput) {
        const command = input.value.trim();
        if (command) {
            consoleOutput.innerHTML += `<div class="log-entry info">[CMD] ${command}</div>`;
            
            if (command.toLowerCase() === 'help') {
                consoleOutput.innerHTML += '<div class="log-entry success">[HELP] 可用命令: help, status, params, run, clear</div>';
            } else if (command.toLowerCase() === 'status') {
                consoleOutput.innerHTML += '<div class="log-entry success">[STATUS] 模型状态: 就绪</div>';
            } else if (command.toLowerCase() === 'params') {
                consoleOutput.innerHTML += '<div class="log-entry success">[PARAMS] 显示当前参数配置</div>';
            } else if (command.toLowerCase() === 'run') {
                runSimulation();
                return;
            } else if (command.toLowerCase() === 'clear') {
                clearConsole();
                input.value = '';
                return;
            } else {
                consoleOutput.innerHTML += `<div class="log-entry error">[ERROR] 未知命令: ${command}</div>`;
            }
            
            consoleOutput.scrollTop = consoleOutput.scrollHeight;
            input.value = '';
        }
    }
}

function saveParams() {
    alert('参数已保存');
}

function createScenario() {
    alert('创建场景功能即将上线');
}

function filterByCategory(category) {
    const cards = document.querySelectorAll('.category-card');
    cards.forEach(card => card.classList.remove('active'));
    
    const activeCard = document.querySelector(`.category-card[data-category="${category}"]`) || 
                       document.querySelector('.category-card');
    activeCard.classList.add('active');
    
    const scenarioCards = document.querySelectorAll('.scenario-card');
    scenarioCards.forEach(card => {
        card.style.display = 'block';
    });
}

function selectCategory(element) {
    const categoryItems = document.querySelectorAll('.category-item');
    categoryItems.forEach(item => item.classList.remove('active'));
    element.classList.add('active');
    
    const category = element.getAttribute('data-category');
    const categoryNames = {
        'all': '全部模型',
        'map': '地图孪生模型',
        'algorithm': '通用算法模型',
        'business': '管网业务模型',
        'other': '其他'
    };
    
    console.log(`已切换到分类: ${categoryNames[category]}`);
}

function toggleModelSource() {
    const formatSelect = document.getElementById('modelFormat');
    const fileGroup = document.getElementById('modelFileGroup');
    const apiGroup = document.getElementById('modelApiGroup');
    const commandGroup = document.getElementById('modelCommandGroup');
    
    if (formatSelect && fileGroup && apiGroup && commandGroup) {
        const selectedFormat = formatSelect.value;
        
        fileGroup.style.display = 'none';
        apiGroup.style.display = 'none';
        commandGroup.style.display = 'none';
        
        if (selectedFormat === 'file') {
            fileGroup.style.display = 'flex';
        } else if (selectedFormat === 'command') {
            fileGroup.style.display = 'flex';
            commandGroup.style.display = 'flex';
        } else if (selectedFormat === 'api') {
            apiGroup.style.display = 'flex';
        }
    }
}

// 分类管理功能
let editingCategory = null;
let selectedColor = '#4CAF50';

function showAddCategoryModal() {
    editingCategory = null;
    document.getElementById('modalTitle').textContent = '添加分类';
    document.getElementById('categoryName').value = '';
    document.getElementById('categoryId').value = '';
    selectedColor = '#4CAF50';
    updateColorSelection();
    document.getElementById('categoryModal').style.display = 'flex';
}

function editCategory(event, btn) {
    event.stopPropagation();
    const categoryItem = btn.closest('.category-item');
    const categoryName = categoryItem.querySelector('span:nth-child(2)').textContent;
    const categoryId = categoryItem.getAttribute('data-category');
    const categoryDot = categoryItem.querySelector('.category-dot');
    const color = categoryDot.style.background;
    
    editingCategory = categoryItem;
    document.getElementById('modalTitle').textContent = '编辑分类';
    document.getElementById('categoryName').value = categoryName;
    document.getElementById('categoryId').value = categoryId;
    
    // 从rgb格式提取颜色值
    const rgbMatch = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (rgbMatch) {
        const r = parseInt(rgbMatch[1]).toString(16).padStart(2, '0');
        const g = parseInt(rgbMatch[2]).toString(16).padStart(2, '0');
        const b = parseInt(rgbMatch[3]).toString(16).padStart(2, '0');
        selectedColor = `#${r}${g}${b}`;
    } else {
        selectedColor = color;
    }
    updateColorSelection();
    document.getElementById('categoryModal').style.display = 'flex';
}

function deleteCategory(event, btn) {
    event.stopPropagation();
    const categoryItem = btn.closest('.category-item');
    const categoryName = categoryItem.querySelector('span:nth-child(2)').textContent;
    
    if (confirm(`确定要删除分类 "${categoryName}" 吗？`)) {
        categoryItem.remove();
        alert('分类已删除');
    }
}

function closeCategoryModal() {
    document.getElementById('categoryModal').style.display = 'none';
    editingCategory = null;
}

function selectColor(element) {
    selectedColor = element.getAttribute('data-color');
    updateColorSelection();
}

function updateColorSelection() {
    const colorOptions = document.querySelectorAll('.color-option');
    colorOptions.forEach(option => {
        if (option.getAttribute('data-color') === selectedColor) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
}

function saveCategory() {
    const name = document.getElementById('categoryName').value.trim();
    const id = document.getElementById('categoryId').value.trim();
    
    if (!name || !id) {
        alert('请填写分类名称和标识');
        return;
    }
    
    if (editingCategory) {
        // 编辑现有分类
        editingCategory.setAttribute('data-category', id);
        editingCategory.querySelector('.category-dot').style.background = selectedColor;
        editingCategory.querySelector('span:nth-child(2)').textContent = name;
        alert('分类已更新');
    } else {
        // 添加新分类
        const categoryList = document.getElementById('categoryList');
        const newCategory = document.createElement('li');
        newCategory.className = 'category-item';
        newCategory.setAttribute('data-category', id);
        newCategory.setAttribute('onclick', 'selectCategory(this)');
        newCategory.innerHTML = `
            <span class="category-dot" style="background: ${selectedColor};"></span>
            <span>${name}</span>
            <span class="category-count">0</span>
            <button class="category-edit-btn" onclick="editCategory(event, this)" title="编辑">✏️</button>
            <button class="category-delete-btn" onclick="deleteCategory(event, this)" title="删除">🗑️</button>
        `;
        categoryList.appendChild(newCategory);
        alert('分类已添加');
    }
    
    closeCategoryModal();
}

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchText = e.target.value.toLowerCase();
            const tableRows = document.querySelectorAll('.model-table tbody tr');
            tableRows.forEach(row => {
                const modelName = row.querySelector('td:first-child').textContent.toLowerCase();
                row.style.display = modelName.includes(searchText) ? '' : 'none';
            });
        });
    }

    const scenarioSearch = document.getElementById('scenarioSearch');
    if (scenarioSearch) {
        scenarioSearch.addEventListener('input', function(e) {
            const searchText = e.target.value.toLowerCase();
            const scenarioCards = document.querySelectorAll('.scenario-card');
            scenarioCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                card.style.display = title.includes(searchText) ? '' : 'none';
            });
        });
    }

    const deleteButtons = document.querySelectorAll('.action-btn.delete');
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (confirm('确定要删除此记录吗？')) {
                alert('删除成功');
            }
        });
    });

    const uploadArea = document.querySelector('.upload-area');
    if (uploadArea) {
        uploadArea.addEventListener('click', function() {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.zip,.tar.gz,.json';
            input.onchange = function(e) {
                const file = e.target.files[0];
                if (file) {
                    alert(`已选择文件: ${file.name}`);
                }
            };
            input.click();
        });
    }

    const registerForm = document.querySelector('.register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('模型注册成功');
            registerForm.reset();
        });
    }

    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => {
        const height = bar.style.height;
        bar.style.height = '0%';
        setTimeout(() => {
            bar.style.height = height;
        }, 100);
    });

    const pieSlices = document.querySelectorAll('.pie-slice');
    pieSlices.forEach((slice, index) => {
        slice.style.opacity = '0';
        slice.style.transform = 'scale(0.8)';
        setTimeout(() => {
            slice.style.opacity = '1';
            slice.style.transform = 'scale(1)';
        }, 200 + index * 100);
    });
});
