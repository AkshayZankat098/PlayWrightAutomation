import { test as base } from '@playwright/test';
import { TodoMVCPage } from '../../pages/TodoMVC_POMs/TodoMVC.js';

export const test = base.extend({

    TodoMVCPage: async ({ page }, use) => {

        const todoMVCPage = new TodoMVCPage(page);
        await use(todoMVCPage);
        
    }

});

export { expect } from '@playwright/test';